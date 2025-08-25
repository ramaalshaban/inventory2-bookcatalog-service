const mainRouters = require("./main");
const sessionRouter = require("./session-router");
module.exports = {
  ...mainRouters,
  BookCatalogServiceRestController: require("./BookCatalogServiceRestController"),
  ...sessionRouter,
};
