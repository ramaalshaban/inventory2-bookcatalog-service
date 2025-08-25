const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class BookCatalogShareTokenQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("bookCatalogShareToken", [], Op.and, Op.eq, input, wClause);
  }
}
class BookCatalogShareTokenQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("bookCatalogShareToken", []);
  }
}

module.exports = {
  BookCatalogShareTokenQueryCache,
  BookCatalogShareTokenQueryCacheInvalidator,
};
