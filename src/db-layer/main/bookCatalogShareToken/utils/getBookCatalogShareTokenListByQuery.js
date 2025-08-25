const { HttpServerError, BadRequestError } = require("common");

const { BookCatalogShareToken } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getBookCatalogShareTokenListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const bookCatalogShareToken = await BookCatalogShareToken.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!bookCatalogShareToken || bookCatalogShareToken.length === 0) return [];

    //      if (!bookCatalogShareToken || bookCatalogShareToken.length === 0) {
    //      throw new NotFoundError(
    //      `BookCatalogShareToken with the specified criteria not found`
    //  );
    //}

    return bookCatalogShareToken.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookCatalogShareTokenListByQuery",
      err,
    );
  }
};

module.exports = getBookCatalogShareTokenListByQuery;
