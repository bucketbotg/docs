module.exports = {
  plugin: {
    name: "theme-meta",
    version: "1.0.0",
    capabilities: ["head"]
  },
  injectHead: () => `
    <meta name="color-scheme" content="dark">
    <meta name="theme-color" content="#0e1015">
  `
};
