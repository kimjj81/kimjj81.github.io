const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('Hexo loads its plugins and renders Markdown with anchors, links and code', async () => {
  const Hexo = require('hexo');
  const hexo = new Hexo(process.cwd(), { silent: true });
  const errors = [];
  hexo.log.error = (...args) => errors.push(args);
  try {
    await hexo.init();
    assert.deepEqual(errors, [], 'plugin load errors must not silently pass');
    hexo.config.markdown.anchors.permalink = true;
    const html = hexo.render.renderSync({
      text: '## Heading\n\nhttps://example.com\n\n```js\nconst x = 1;\n```\n\n<span>inline HTML</span>',
      engine: 'md'
    });
    assert.match(html, /id="Heading"/);
    assert.match(html, /href="#Heading"/);
    assert.match(html, /href="https:\/\/example.com"/);
    assert.match(html, /const x = 1;/);
    assert.match(html, /<span>inline HTML<\/span>/);
  } finally {
    await hexo.exit();
  }
});

test('Stylus resolves wildcard imports using the patched glob major', () => {
  const stylus = require('stylus');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hexo-stylus-'));
  try {
    fs.mkdirSync(path.join(dir, 'parts'));
    fs.writeFileSync(path.join(dir, 'parts', 'color.styl'), 'body\n  color red\n');
    const css = stylus('@import "parts/*.styl"').set('filename', path.join(dir, 'main.styl')).render();
    assert.match(css, /body\s*\{/);
    assert.match(css, /color: #f00;/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
