const BookCatalogServiceRestController = require("./BookCatalogServiceRestController");

module.exports = (name, routeName, req, res) => {
  const restController = new BookCatalogServiceRestController(
    name,
    routeName,
    req,
    res,
  );
  return restController;
};
