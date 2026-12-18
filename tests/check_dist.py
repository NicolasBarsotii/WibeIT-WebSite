"""Check the actual dist with local HTTP and the project's response headers."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
headers = json.loads((root / 'vercel.json').read_text())['headers'][0]['headers']
pages = json.loads((root / 'scripts/seo-data.json').read_text())['pages']
assert (dist / 'index.html').is_file(), 'Execute o build antes do teste.'


class LocalSite(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        for item in headers:
            self.send_header(item['key'], item['value'])
        super().end_headers()


with ThreadingHTTPServer(('127.0.0.1', 0), partial(LocalSite, directory=str(dist))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f'http://127.0.0.1:{server.server_port}'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
        for enabled in (True, False):
            ctx = browser.new_context(java_script_enabled=enabled, reduced_motion='reduce')
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda err: errors.append(str(err)))
            page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
            for file in [*pages, '404.html']:
                url = origin + '/' + file.removesuffix('index.html')
                assert page.goto(url).status == 200
                for width in (320, 390, 768, 1440):
                    page.set_viewport_size({'width':width, 'height':900})
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (file, width, enabled)
                if file != '404.html':
                    assert page.locator('footer [data-contact-links] a').count() == 3
                if file == 'index.html':
                    assert page.locator('#quote-form').is_visible() == enabled
                    assert page.locator('#direct-contact a:visible').count() == 3
                    if enabled:
                        page.evaluate("""() => {
                          const form = document.querySelector('#quote-form');
                          for (const a of document.querySelectorAll('[data-catalog-card] [data-service]')) {
                            a.click();
                            if (form.elements.servico.value !== a.dataset.service) throw Error(a.dataset.service);
                          }
                        }""")
                        page.fill('[name=nome]', 'Teste')
                        page.fill('[name=email]', 'teste@example.com')
                        page.fill('[name=mensagem]', 'Consulta fictícia para validar a prévia.')
                        page.click('#quote-form button[type=submit]')
                        assert 'Consultoria de compra de hardware' in page.input_value('#quote-preview')
                        assert page.is_visible('#send-wa')
                        page.fill('[name=mensagem]', 'Nova descrição de teste.')
                        assert page.is_hidden('#quote-result')
            assert not errors, errors
            print('PASS dist / JavaScript', enabled)
            ctx.close()
        browser.close()
    server.shutdown()
