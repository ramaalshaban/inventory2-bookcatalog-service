const utils = require("./utils");
const dbApiScripts = require("./dbApiScripts");

module.exports = {
  createBookCatalogShareToken: utils.createBookCatalogShareToken,
  getIdListOfBookCatalogShareTokenByField:
    utils.getIdListOfBookCatalogShareTokenByField,
  getBookCatalogShareTokenById: utils.getBookCatalogShareTokenById,
  getBookCatalogShareTokenAggById: utils.getBookCatalogShareTokenAggById,
  getBookCatalogShareTokenListByQuery:
    utils.getBookCatalogShareTokenListByQuery,
  getBookCatalogShareTokenStatsByQuery:
    utils.getBookCatalogShareTokenStatsByQuery,
  getBookCatalogShareTokenByQuery: utils.getBookCatalogShareTokenByQuery,
  updateBookCatalogShareTokenById: utils.updateBookCatalogShareTokenById,
  updateBookCatalogShareTokenByIdList:
    utils.updateBookCatalogShareTokenByIdList,
  updateBookCatalogShareTokenByQuery: utils.updateBookCatalogShareTokenByQuery,
  deleteBookCatalogShareTokenById: utils.deleteBookCatalogShareTokenById,
  deleteBookCatalogShareTokenByQuery: utils.deleteBookCatalogShareTokenByQuery,
};
