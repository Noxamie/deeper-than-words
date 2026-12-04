"""One-purpose live check explicitly authorized for the two attached accounts."""
import os
import re
import sys
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from provided_accounts import load_private

ALLOWED_HOST="https://uckeghfokjqixnodktrq.supabase.co"

def main():
    if len(sys.argv)!=3 or sys.argv[2]!="--owner-authorized-identity-only":
        raise RuntimeError()
    secret=load_private(Path(sys.argv[1]))
    settings=json.loads((Path(__file__).parent.parent/"docs/cloud-config.json").read_text())
    if settings.get("url")!=ALLOWED_HOST or settings.get("researchEnabled") is not False:
        raise RuntimeError()
    public_key=settings.get("key","")
    if not re.fullmatch(r"sb_publishable_[A-Za-z0-9_-]+", public_key):
        raise RuntimeError()
    code_by_account={}
    with sync_playwright() as pw:
        proxy=os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
        browser=pw.chromium.launch(executable_path="/usr/bin/chromium",args=["--no-sandbox"],
            **({"proxy":{"server":proxy}} if proxy else {}))
        for label in ("A","B"):
            for device in ("desktop","mobile"):
                context=browser.new_context(**(pw.devices["iPhone 13"] if device=="mobile" else {}))
                try:
                    api=context.request
                    headers={"apikey":public_key}
                    login=api.post(ALLOWED_HOST+"/auth/v1/token?grant_type=password",
                        headers=headers, data={field.lower():secret[f"TEST_ACCOUNT_{label}_{field}"] for field in ("EMAIL","PASSWORD")},
                        max_redirects=0,timeout=15000)
                    if login.status!=200:
                        print(f'{label} / {device}: Auth HTTP {login.status}.')
                        raise RuntimeError()
                    payload=login.json()
                    user=payload["user"]["id"]
                    headers["Authorization"]="Bearer "+payload["access_token"]
                    response=api.get(ALLOWED_HOST+"/rest/v1/member_profiles",
                        params={"select":"user_id,display_name,friend_code","user_id":"eq."+user,"limit":"2"},
                        headers=headers,max_redirects=0,timeout=15000)
                    if response.status!=200:
                        print(f'{label} / {device}: профиль HTTP {response.status}.')
                        raise RuntimeError()
                    rows=response.json()
                    if len(rows)!=1: print(f'{label} / {device}: профиль не найден.')
                    if len(rows)!=1 or rows[0]["user_id"]!=user or not rows[0]["display_name"] or not rows[0]["friend_code"]:
                        raise RuntimeError()
                    identity=(user,rows[0]["friend_code"])
                    if label in code_by_account:
                        if code_by_account[label]!=identity: raise RuntimeError()
                    else: code_by_account[label]=identity
                    print(f"{label} / {device}: вход, профиль и код проверены.")
                finally: context.close()
        if code_by_account["A"][0]==code_by_account["B"][0] or code_by_account["A"][1]==code_by_account["B"][1]:
            raise RuntimeError()
        print("Коды различаются между аккаунтами и совпадают в независимых контекстах.")

if __name__=="__main__":
    try: main()
    except Exception:
        print("Разрешённая проверка не завершилась. Данные запроса скрыты.",file=sys.stderr)
        sys.exit(1)
