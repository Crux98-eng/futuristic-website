module.exports = {
  reactScriptsVersion: "react-scripts",
  style: {
    css: {
      loaderOptions: () => {
        return {
          url: false,
        };
      },
    },
  },
  devServer: (devServerConfig) => {
    devServerConfig.historyApiFallback = true;
    return devServerConfig;
  },
};
