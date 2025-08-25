const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const BookCatalogServiceManager = require("../../service-manager/BookCatalogServiceManager");

/* Base Class For the Crud Routes Of DbObject Book */
class BookManager extends BookCatalogServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "book";
    this.modelName = "Book";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = BookManager;
