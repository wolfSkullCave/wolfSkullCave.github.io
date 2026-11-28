const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: "production",
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { from: "public/index.html", to: "index.html" },
        { from: "public/style.css", to: "style.css" },
        { from: "public/img", to: "img", noErrorOnMissing: true },
        { from: "public/v1", to: "v1" },
      ],
    }),
  ],
};
