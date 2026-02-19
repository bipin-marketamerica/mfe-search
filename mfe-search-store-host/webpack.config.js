const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const HtmlWebPackPlugin = require("html-webpack-plugin");
const { ProvidePlugin } = require("webpack");
const deps = require("./package.json").dependencies;
const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = (env, argv) => {
  const isDev = argv.mode === "development";
  const isLocal = env.local ?? false;
  const domainEndpoint = () => {
    return "d29q5zo2af0lw0.cloudfront.net";
  };
  return {
    output: {
      publicPath: "auto",
      filename: "mfe-store-host.js",
      clean: true,
    },
    devtool: isDev ? "source-map" : false,
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },
    optimization: {
      minimize: !isDev,
      minimizer: [
        new TerserPlugin({ extractComments: false }),
        new CssMinimizerPlugin(),
      ],
    },
    devServer: {
      port: 3013,
      historyApiFallback: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods":
          "GET, POST, PUT, DELETE, PATCH, OPTIONS",
        "Access-Control-Allow-Headers":
          "X-Requested-With, content-type, Authorization",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    },

    module: {
      rules: [
        {
          test: /\.(png|jp(e*)g|svg|gif)$/,
          type: "asset/resource",
        },
        {
          test: /\.m?js/,
          type: "javascript/auto",
          resolve: {
            fullySpecified: false,
          },
        },
        {
          test: /\.(css|s[ac]ss)$/i,
          use: ["style-loader", "css-loader", "postcss-loader", "sass-loader"],
        },
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
          },
        },
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "ts-loader",
          },
        },
      ],
    },

    plugins: [
      new ModuleFederationPlugin({
        name: "mfeSearchStoreContainer",
        filename: `remoteEntry-search-store.js`,
        remotes: {
          mfeStore: `mfeStore@https://${domainEndpoint()}/Store/remoteEntry-search.js`,
          mfeProducts: `mfeProducts@https://${domainEndpoint()}/Products/remoteEntry-search.js`,
          mfeSearchFilter: `mfeSearchFilter@https://${domainEndpoint()}/SearchFilter/remoteEntry-search.js`,
        },
        shared: {
          ...deps,
          react: {
            singleton: true,
            requiredVersion: deps.react,
          },
          "react-dom": {
            singleton: true,
            requiredVersion: deps["react-dom"],
          },
          jotai: {
            singleton: true,
            requiredVersion: deps["jotai"],
          },
          "@fontsource/roboto": {
            singleton: true,
          },
        },
      }),
      //   new HtmlWebPackPlugin({
      //     template: "./src/index.html",
      //   }),
      new ProvidePlugin({
        React: "./React",
        ReactDOM: "./ReactDOM",
        ReactDOMClient: "./ReactDOMClient",
      }),
    ],
  };
};
