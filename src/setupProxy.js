const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  const apiKey = process.env.REACT_APP_GOLDAPI_KEY;
  if (!apiKey) {
    console.warn("REACT_APP_GOLDAPI_KEY not set - metals API will fail");
  }
  app.use(
    "/api",
    createProxyMiddleware({
      target: "https://www.goldapi.io",
      changeOrigin: true,
      secure: true,
      onProxyReq: (proxyReq) => {
        if (apiKey) {
          proxyReq.setHeader("x-access-token", apiKey);
          proxyReq.setHeader("Content-Type", "application/json");
        }
      },
    })
  );
};
