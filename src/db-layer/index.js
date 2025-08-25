const mainFunctions = require("./main");

module.exports = {
  // main Database
  // Book Db Object
  dbGetBook: mainFunctions.dbGetBook,
  dbCreateBook: mainFunctions.dbCreateBook,
  dbUpdateBook: mainFunctions.dbUpdateBook,
  dbDeleteBook: mainFunctions.dbDeleteBook,
  dbListBooks: mainFunctions.dbListBooks,
  createBook: mainFunctions.createBook,
  getIdListOfBookByField: mainFunctions.getIdListOfBookByField,
  getBookById: mainFunctions.getBookById,
  getBookAggById: mainFunctions.getBookAggById,
  getBookListByQuery: mainFunctions.getBookListByQuery,
  getBookStatsByQuery: mainFunctions.getBookStatsByQuery,
  getBookByQuery: mainFunctions.getBookByQuery,
  updateBookById: mainFunctions.updateBookById,
  updateBookByIdList: mainFunctions.updateBookByIdList,
  updateBookByQuery: mainFunctions.updateBookByQuery,
  deleteBookById: mainFunctions.deleteBookById,
  deleteBookByQuery: mainFunctions.deleteBookByQuery,
  getBookByIsbn: mainFunctions.getBookByIsbn,

  // BookCatalogShareToken Db Object
  createBookCatalogShareToken: mainFunctions.createBookCatalogShareToken,
  getIdListOfBookCatalogShareTokenByField:
    mainFunctions.getIdListOfBookCatalogShareTokenByField,
  getBookCatalogShareTokenById: mainFunctions.getBookCatalogShareTokenById,
  getBookCatalogShareTokenAggById:
    mainFunctions.getBookCatalogShareTokenAggById,
  getBookCatalogShareTokenListByQuery:
    mainFunctions.getBookCatalogShareTokenListByQuery,
  getBookCatalogShareTokenStatsByQuery:
    mainFunctions.getBookCatalogShareTokenStatsByQuery,
  getBookCatalogShareTokenByQuery:
    mainFunctions.getBookCatalogShareTokenByQuery,
  updateBookCatalogShareTokenById:
    mainFunctions.updateBookCatalogShareTokenById,
  updateBookCatalogShareTokenByIdList:
    mainFunctions.updateBookCatalogShareTokenByIdList,
  updateBookCatalogShareTokenByQuery:
    mainFunctions.updateBookCatalogShareTokenByQuery,
  deleteBookCatalogShareTokenById:
    mainFunctions.deleteBookCatalogShareTokenById,
  deleteBookCatalogShareTokenByQuery:
    mainFunctions.deleteBookCatalogShareTokenByQuery,
};
