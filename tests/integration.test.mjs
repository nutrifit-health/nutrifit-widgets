import assert from 'node:assert/strict';
import { test } from 'node:test';
import { integrationCode } from '../examples/consumer-site/src/integration.js';
import { widgets } from '../src/core/registry.js';
import { createWidgetUrl } from '../src/core/options.js';

for (const host of ['https://nutrifit.health', 'http://localhost:5100']) {
  test(`использует выбранный адрес ${host} в предпросмотре и примерах интеграции`, () => {
    for (const [calculator, definition] of Object.entries(widgets)) {
      const options = { calculator, definition, locale: 'en', theme: 'light', host };
      const react = integrationCode({ ...options, mode: 'react' });
      assert.ok(react.includes(`hostUrl="${host}"`));

      const javascript = integrationCode({ ...options, mode: 'javascript' });
      assert.ok(javascript.includes(`from '${host}/widgets/v1/core/index.js'`));
      assert.ok(javascript.includes(`hostUrl: '${host}'`));

      const iframe = integrationCode({ ...options, mode: 'iframe' });
      const url = new URL(iframe.match(/src="([^"\n]+)"/)[1].replaceAll('&amp;', '&'));
      assert.equal(url.origin, host);
      assert.equal(url.pathname, definition.path);
      assert.equal(url.searchParams.get('lang'), 'en');
      assert.equal(url.searchParams.get('theme'), 'light');

      const preview = createWidgetUrl(definition, {
        hostUrl: host, locale: 'en', theme: 'light',
      }, 'demo-test', 'http://127.0.0.1:5178');
      assert.equal(preview.origin, url.origin);
      assert.equal(preview.pathname, url.pathname);
    }
  });
}
