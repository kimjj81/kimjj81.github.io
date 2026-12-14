Based on hexojs/hexo-renderer-markdown-it 7.1.1 (MIT; see LICENSE).

The upstream release depends on vulnerable markdown-it 13 and imports its private
CommonJS token module, which is unavailable in markdown-it 14. This local copy:

- requires markdown-it ^14.3.3;
- obtains the token constructor from the current heading token for permalinks,
  avoiding the private module import;
- omits upstream development dependencies and maintenance scripts.

All other runtime code is unchanged. Compatibility is covered by
`node --test test/dependency-compatibility.test.cjs` and the full Hexo build.
Replace this copy with an upstream release once it supports a patched markdown-it.
