import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WIDGET_PANEL_IDS, parseWidgetPanelId } from '../shared/widget-panels.ts';

const read = (path: string): string => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('C-LAB standalone widgets', () => {
  it('accepts only allowlisted panel ids', () => {
    assert.equal(parseWidgetPanelId('fear-greed'), 'fear-greed');
    assert.equal(parseWidgetPanelId(' FSI '), 'fsi');
    assert.equal(parseWidgetPanelId('map'), null);
    assert.equal(parseWidgetPanelId(null), null);
  });

  it('every widget id is a dashboard panel and has a loader', () => {
    const panels = read('src/config/panels.ts');
    const loaders = read('src/widget/widget-panels.ts');
    for (const id of WIDGET_PANEL_IDS) {
      assert.match(panels, new RegExp(`'${id}'`), `${id} missing from src/config/panels.ts`);
      assert.match(loaders, new RegExp(`(^|\\s)'?${id}'?: \\{`, 'm'), `${id} missing from WIDGET_PANELS`);
    }
  });

  it('nginx and vercel serve /widget with the same CSP, framable by any site', () => {
    const nginx = read('docker/nginx.conf');
    const vercel = JSON.parse(read('vercel.json')) as { headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }> };
    for (const path of ['/widget', '/widget.html']) {
      const block = nginx.split(`location = ${path} {`)[1]?.split('}')[0] ?? '';
      const nginxCsp = /Content-Security-Policy "([^"]+)"/.exec(block)?.[1];
      const vercelCsp = vercel.headers.find((h) => h.source === path)?.headers.find((h) => h.key === 'Content-Security-Policy')?.value;
      assert.ok(nginxCsp, `nginx ${path} CSP`);
      assert.equal(nginxCsp, vercelCsp, `${path} CSP parity`);
      assert.match(nginxCsp, /frame-ancestors \*/);
      assert.match(block, /try_files \/widget\/widget\.html =404;/);
    }
  });
});
