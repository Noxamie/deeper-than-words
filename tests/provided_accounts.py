"""Log in only on a documented isolated Supabase project.

Values are read from the explicitly supplied environment file and do not appear
in diagnostic output. This runner does not create, reset or delete accounts.
"""
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

def load_private(path):
    data = {}
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        match = re.fullmatch(r"\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*)", line)
        if match:
            name, value = match.groups()
            data[name] = value[1:-1] if len(value)>1 and value[0]==value[-1] and value[0] in ('"', "'") else value
    return data

def verified_url(data, public_config):
    url = os.environ.get("TEST_SUPABASE_URL", data.get("TEST_SUPABASE_URL", ""))
    key = os.environ.get("TEST_SUPABASE_PUBLISHABLE_KEY", data.get("TEST_SUPABASE_PUBLISHABLE_KEY", ""))
    if not re.fullmatch(r"https://[a-z\d]+\.supabase\.co", url) or not key or url == public_config["url"]:
        raise RuntimeError("Раздельный тестовый Supabase не подтверждён.")
    if not key.startswith("sb_publishable_"):
        raise RuntimeError("Требуется публичный Publishable key тестового проекта.")
    return {"url": url, "key": key, "researchEnabled": False}

def run():
    data = load_private(Path(sys.argv[1]))
    production=json.loads((Path(__file__).parent.parent/"docs/cloud-config.json").read_text())
    config=verified_url(data,production)
    print("Изолированный адрес тестовой конфигурации проверен.")
    base="http://127.0.0.1:3003/"
    base_host=urlsplit(base).netloc
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        codes={}
        for label in ("A","B"):
            for device in ("desktop","mobile"):
                options={} if device=="desktop" else pw.devices["iPhone 13"]
                context=browser.new_context(**options)
                # Refuse any unexpected external destination, including the production Supabase.
                def route_requests(route):
                    url=urlsplit(route.request.url)
                    if url.netloc==base_host and url.path.endswith("/cloud-config.json"):
                        route.fulfill(json=config)
                    elif url.netloc in {base_host,urlsplit(config["url"]).netloc}:
                        route.continue_()
                    else: route.abort()
                context.route("**/*",route_requests)
                page=context.new_page()
                page.goto(base)
                if device=="mobile": page.locator('[data-action="menu"]').click()
                page.locator('#navigation [data-action="go:account"]').click()
                page.locator('#cloud-auth input[name=email]').fill(data[f"TEST_ACCOUNT_{label}_EMAIL"])
                page.locator('#cloud-auth input[name=password]').fill(data[f"TEST_ACCOUNT_{label}_PASSWORD"])
                page.locator('#cloud-auth button[value=signin]').click()
                code=page.locator('#cloud-name code')
                expect(code).to_be_visible(timeout=12000)
                current=code.inner_text()
                if label in codes: assert current==codes[label]
                else: codes[label]=current
                context.close()
                print(f"{label} / {device}: вход и код проверены.")
        assert codes["A"]!=codes["B"]
        print("Коды различаются между аккаунтами и совпадают между устройствами.")

if __name__=="__main__":
    try: run()
    except Exception:
        # Playwright exceptions may echo filled input values. Never print them.
        print("Проверка предоставленных аккаунтов остановлена. Проверь изолированный URL, публичный ключ и доступы.", file=sys.stderr)
        sys.exit(1)
