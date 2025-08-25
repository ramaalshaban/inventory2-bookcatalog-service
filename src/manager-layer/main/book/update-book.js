const BookManager = require("./BookManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbUpdateBook } = require("dbLayer");

class UpdateBookManager extends BookManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateBook",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "book";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.bookId = this.bookId;
    jsonObj.title = this.title;
    jsonObj.author = this.author;
    jsonObj.price = this.price;
    jsonObj.isbn = this.isbn;
    jsonObj.publisher = this.publisher;
    jsonObj.year = this.year;
    jsonObj.description = this.description;
    jsonObj.genre = this.genre;
    jsonObj.metadata = this.metadata;
  }

  readRestParameters(request) {
    this.bookId = request.params?.bookId;
    this.title = request.body?.title;
    this.author = request.body?.author;
    this.price = request.body?.price;
    this.isbn = request.body?.isbn;
    this.publisher = request.body?.publisher;
    this.year = request.body?.year;
    this.description = request.body?.description;
    this.genre = request.body?.genre;
    this.metadata = request.body?.metadata;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.bookId = request.mcpParams.bookId;
    this.title = request.mcpParams.title;
    this.author = request.mcpParams.author;
    this.price = request.mcpParams.price;
    this.isbn = request.mcpParams.isbn;
    this.publisher = request.mcpParams.publisher;
    this.year = request.mcpParams.year;
    this.description = request.mcpParams.description;
    this.genre = request.mcpParams.genre;
    this.metadata = request.mcpParams.metadata;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getBookById } = require("dbLayer");
    this.book = await getBookById(this.bookId);
    if (!this.book) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.bookId == null) {
      throw new BadRequestError("errMsg_bookIdisRequired");
    }

    // ID
    if (
      this.bookId &&
      !isValidObjectId(this.bookId) &&
      !isValidUUID(this.bookId)
    ) {
      throw new BadRequestError("errMsg_bookIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.book?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateBook function to update the book and return the result to the controller
    const book = await dbUpdateBook(this);

    return book;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.bookId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      title: this.title,
      author: this.author,
      price: this.price,
      isbn: this.isbn,
      publisher: this.publisher,
      year: this.year,
      description: this.description,
      genre: this.genre,
      metadata: this.metadata
        ? typeof this.metadata == "string"
          ? JSON.parse(this.metadata)
          : this.metadata
        : null,
    };

    return dataClause;
  }
}

module.exports = UpdateBookManager;
