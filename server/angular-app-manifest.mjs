
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/payload"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 679, hash: '76e1435a7d4e6396501a24cf6c312f9898231790c0d64dc95f9286412e31f454', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 957, hash: 'f305752c61ecfaca05c410c8f710419f628d66246a03fb864c96eae1cda9839d', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 100931, hash: 'cab89e63f0c6d707fac9cfcc2e4504c9c027928460f54203d4e665fa4bf22d39', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'payload/index.html': {size: 26927, hash: 'db1f24598d57b70ede93d075c6864e9688dca925b08bc94282da69e4358c6220', text: () => import('./assets-chunks/payload_index_html.mjs').then(m => m.default)},
    'styles-PL3ZO7JF.css': {size: 774, hash: 'q9wItYLDj7A', text: () => import('./assets-chunks/styles-PL3ZO7JF_css.mjs').then(m => m.default)}
  },
};
