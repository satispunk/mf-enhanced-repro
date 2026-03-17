const path = require('path');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  entry: './src/index.js',
  mode: 'production',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    alias: {
      'lib-a': path.resolve(__dirname, 'packages/lib-a'),
      'lib-b': path.resolve(__dirname, 'packages/lib-b'),
      'lib-c': path.resolve(__dirname, 'packages/lib-c'),
      'lib-d': path.resolve(__dirname, 'packages/lib-d'),
      'lib-e': path.resolve(__dirname, 'packages/lib-e'),
    },
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'App',
      filename: 'remoteEntry.js',
      dts: false,
      // Only lib-a and lib-b are shared.
      // lib-c, lib-d, lib-e are NOT shared — they can be concatenated with lib-b.
      // lib-b re-exports TagAppearance from lib-a (shared/ConsumeSharedModule).
      // This should trigger the concatenation crash: lib-b gets concatenated with
      // lib-c/d/e, but lib-a is external (ConsumeSharedModule), and the re-export
      // of TagAppearance can't be resolved during code generation.
      shared: {
        'lib-a': {
          singleton: true,
          requiredVersion: '1.0.0',
        },
        'lib-b': {
          singleton: true,
          requiredVersion: '1.0.0',
        },
      },
    }),
  ],
};
