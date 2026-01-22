const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'orders',
  exposes: {
    './routes': './src/app/app.routes.ts',
  },
  shared: {
    '@angular/core': { singleton: true, strictVersion: false },
    '@angular/common': { singleton: true, strictVersion: false },
    '@angular/router': { singleton: true, strictVersion: false },
    '@angular/platform-browser': { singleton: true, strictVersion: false },
    rxjs: { singleton: true },
  },
});
