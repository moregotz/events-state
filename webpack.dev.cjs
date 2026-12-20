const path = require('path');
const { merge } = require('webpack-merge');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'development',
  entry: './src/index.jsx',
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'dist'),
      publicPath: '',
    },
    port: 8080,
  },
});
