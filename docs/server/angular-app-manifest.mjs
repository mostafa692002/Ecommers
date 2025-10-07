
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Ecommers/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Ecommers"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-3D7YAPSI.js",
      "chunk-FMUO2B33.js",
      "chunk-HP3S7D3T.js",
      "chunk-KMUZPL3V.js"
    ],
    "route": "/Ecommers/home"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-T6VXAM35.js",
      "chunk-FMUO2B33.js",
      "chunk-HP3S7D3T.js"
    ],
    "route": "/Ecommers/products"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-G6JQFFX5.js",
      "chunk-HP3S7D3T.js"
    ],
    "route": "/Ecommers/product-detils/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-XHHV5KIW.js"
    ],
    "route": "/Ecommers/cart"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-4VE43PA5.js",
      "chunk-ZOHC5V4B.js"
    ],
    "route": "/Ecommers/address/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-WNZKXOSP.js",
      "chunk-KMUZPL3V.js"
    ],
    "route": "/Ecommers/categories"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YPX3EVF3.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-RZCKSRQZ.js"
    ],
    "route": "/Ecommers/brands"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2ZEVZIW6.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-YWNQQZEI.js",
      "chunk-ZOHC5V4B.js"
    ],
    "route": "/Ecommers/register"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2ZEVZIW6.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-VDDRDAG4.js",
      "chunk-ZOHC5V4B.js"
    ],
    "route": "/Ecommers/login"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2ZEVZIW6.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js",
      "chunk-SP7QXVLA.js"
    ],
    "route": "/Ecommers/forget-password"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-IXW5KPK6.js",
      "chunk-SHTCI25I.js",
      "chunk-POUEFXQ3.js",
      "chunk-VNWYYZPS.js"
    ],
    "route": "/Ecommers/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 31701, hash: 'aa685a271bce86dd202e0fc41d16ab2f415706c1f468b020d37335ef4202c225', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 2805, hash: 'bf514051ae9ebd78c2e12c500883542abefd56ee155e769db147a8432f93f639', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 49248, hash: '1e9d9c75490a8d4711bbc539b405fdcda0c22aef388d9847795b27e021541ff0', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'categories/index.html': {size: 49144, hash: 'd55bc2fe77e396ca4e1dfe1b801ab11cc2108385c2bbb9390a346f2803cf8d4d', text: () => import('./assets-chunks/categories_index_html.mjs').then(m => m.default)},
    'index.html': {size: 48831, hash: '0078740bdab9602345486642301d22f5b1c8c89b5ea3420e06ba8e4e547adb19', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 49144, hash: 'c57726b1489ff6501497ee04b679e94da09ce6e981571ce3ce9ebd93b0e71d24', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'products/index.html': {size: 49196, hash: '243341450f1f7932ba800445ba096afc51dd61acd8341856eef5e937620d99c1', text: () => import('./assets-chunks/products_index_html.mjs').then(m => m.default)},
    'brands/index.html': {size: 49092, hash: 'e5f7787be5d2e0319b1b28ac2c160689611e60bedfc78378f92adeb42cab7051', text: () => import('./assets-chunks/brands_index_html.mjs').then(m => m.default)},
    'forget-password/index.html': {size: 42016, hash: '5f93c064d3c36c1a9d58ed7cc6d937acad5dc2e98b5010af7bc409b814241410', text: () => import('./assets-chunks/forget-password_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 49424, hash: 'd0affed5840f310ac4a6cc9170e629cb67f27e1696c6e25d1f1400bed4c8e94a', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'cart/index.html': {size: 49092, hash: 'd5e9e6442d4d215244611e6ad406fda015b640a6cef8a5413896818d9eff4017', text: () => import('./assets-chunks/cart_index_html.mjs').then(m => m.default)},
    'styles-YRZNHW7L.css': {size: 381963, hash: 'WT9sMZ8LXYI', text: () => import('./assets-chunks/styles-YRZNHW7L_css.mjs').then(m => m.default)}
  },
};
