const BookCatalogServiceMcpController = require("./BookCatalogServiceMcpController");

module.exports = (name, routeName, params) => {
  const mcpController = new BookCatalogServiceMcpController(
    name,
    routeName,
    params,
  );
  return mcpController;
};
