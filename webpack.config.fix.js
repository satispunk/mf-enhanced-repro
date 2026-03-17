const path = require('path');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

// Same config but with concatenateModules disabled — this is the workaround.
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
  optimization: {
    concatenateModules: false, // <-- workaround
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'App',
      filename: 'remoteEntry.js',
      dts: false,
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
