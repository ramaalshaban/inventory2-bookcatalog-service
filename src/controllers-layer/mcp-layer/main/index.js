module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    bookMcpRouter: require("./book")(headers),
    bookCatalogShareTokenMcpRouter: require("./bookCatalogShareToken")(headers),
  };
};
