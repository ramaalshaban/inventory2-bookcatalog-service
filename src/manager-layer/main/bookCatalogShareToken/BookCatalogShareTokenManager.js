const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const BookCatalogServiceManager = require("../../service-manager/BookCatalogServiceManager");

/* Base Class For the Crud Routes Of DbObject BookCatalogShareToken */
class BookCatalogShareTokenManager extends BookCatalogServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "bookCatalogShareToken";
    this.modelName = "BookCatalogShareToken";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = BookCatalogShareTokenManager;
