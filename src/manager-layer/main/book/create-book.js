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
const { dbCreateBook } = require("dbLayer");

class CreateBookManager extends BookManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createBook",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "book";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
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
    this.title = request.body?.title;
    this.author = request.body?.author;
    this.price = request.body?.price;
    this.isbn = request.body?.isbn;
    this.publisher = request.body?.publisher;
    this.year = request.body?.year;
    this.description = request.body?.description;
    this.genre = request.body?.genre;
    this.metadata = request.body?.metadata;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.title = request.mcpParams.title;
    this.author = request.mcpParams.author;
    this.price = request.mcpParams.price;
    this.isbn = request.mcpParams.isbn;
    this.publisher = request.mcpParams.publisher;
    this.year = request.mcpParams.year;
    this.description = request.mcpParams.description;
    this.genre = request.mcpParams.genre;
    this.metadata = request.mcpParams.metadata;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.title == null) {
      throw new BadRequestError("errMsg_titleisRequired");
    }

    if (this.author == null) {
      throw new BadRequestError("errMsg_authorisRequired");
    }

    if (this.price == null) {
      throw new BadRequestError("errMsg_priceisRequired");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.book?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateBook function to create the book and return the result to the controller
    const book = await dbCreateBook(this);

    return book;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.bookId = this.id;
    if (!this.bookId) this.bookId = newUUID(false);

    const dataClause = {
      id: this.bookId,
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

module.exports = CreateBookManager;
