const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Book } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { BookQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteBookCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, Book, instanceMode);
    this.commandName = "dbDeleteBook";
    this.nullResult = false;
    this.objectName = "book";
    this.serviceLabel = "inventory-bookcatalog-service";
    this.dbEvent = "inventory2-bookcatalog-service-dbevent-book-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new BookQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "book",
      this.session,
      this.requestId,
    );
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteBook = async (input) => {
  input.id = input.bookId;
  const dbDeleteCommand = new DbDeleteBookCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteBook;
