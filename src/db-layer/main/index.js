const bookFunctions = require("./book");
const bookCatalogShareTokenFunctions = require("./bookCatalogShareToken");

module.exports = {
  // main Database
  // Book Db Object
  dbGetBook: bookFunctions.dbGetBook,
  dbCreateBook: bookFunctions.dbCreateBook,
  dbUpdateBook: bookFunctions.dbUpdateBook,
  dbDeleteBook: bookFunctions.dbDeleteBook,
  dbListBooks: bookFunctions.dbListBooks,
  createBook: bookFunctions.createBook,
  getIdListOfBookByField: bookFunctions.getIdListOfBookByField,
  getBookById: bookFunctions.getBookById,
  getBookAggById: bookFunctions.getBookAggById,
  getBookListByQuery: bookFunctions.getBookListByQuery,
  getBookStatsByQuery: bookFunctions.getBookStatsByQuery,
  getBookByQuery: bookFunctions.getBookByQuery,
  updateBookById: bookFunctions.updateBookById,
  updateBookByIdList: bookFunctions.updateBookByIdList,
  updateBookByQuery: bookFunctions.updateBookByQuery,
  deleteBookById: bookFunctions.deleteBookById,
  deleteBookByQuery: bookFunctions.deleteBookByQuery,
  getBookByIsbn: bookFunctions.getBookByIsbn,

  // BookCatalogShareToken Db Object
  createBookCatalogShareToken:
    bookCatalogShareTokenFunctions.createBookCatalogShareToken,
  getIdListOfBookCatalogShareTokenByField:
    bookCatalogShareTokenFunctions.getIdListOfBookCatalogShareTokenByField,
  getBookCatalogShareTokenById:
    bookCatalogShareTokenFunctions.getBookCatalogShareTokenById,
  getBookCatalogShareTokenAggById:
    bookCatalogShareTokenFunctions.getBookCatalogShareTokenAggById,
  getBookCatalogShareTokenListByQuery:
    bookCatalogShareTokenFunctions.getBookCatalogShareTokenListByQuery,
  getBookCatalogShareTokenStatsByQuery:
    bookCatalogShareTokenFunctions.getBookCatalogShareTokenStatsByQuery,
  getBookCatalogShareTokenByQuery:
    bookCatalogShareTokenFunctions.getBookCatalogShareTokenByQuery,
  updateBookCatalogShareTokenById:
    bookCatalogShareTokenFunctions.updateBookCatalogShareTokenById,
  updateBookCatalogShareTokenByIdList:
    bookCatalogShareTokenFunctions.updateBookCatalogShareTokenByIdList,
  updateBookCatalogShareTokenByQuery:
    bookCatalogShareTokenFunctions.updateBookCatalogShareTokenByQuery,
  deleteBookCatalogShareTokenById:
    bookCatalogShareTokenFunctions.deleteBookCatalogShareTokenById,
  deleteBookCatalogShareTokenByQuery:
    bookCatalogShareTokenFunctions.deleteBookCatalogShareTokenByQuery,
};
