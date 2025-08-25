const { HttpServerError, BadRequestError } = require("common");

const { BookCatalogShareToken } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getBookCatalogShareTokenByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const bookCatalogShareToken = await BookCatalogShareToken.findOne({
      where: { ...query, isActive: true },
    });

    if (!bookCatalogShareToken) return null;
    return bookCatalogShareToken.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookCatalogShareTokenByQuery",
      err,
    );
  }
};

module.exports = getBookCatalogShareTokenByQuery;
