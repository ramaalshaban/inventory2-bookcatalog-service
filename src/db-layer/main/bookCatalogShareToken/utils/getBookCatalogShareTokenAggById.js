const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const { Book, BookCatalogShareToken } = require("models");
const { Op } = require("sequelize");

const getBookCatalogShareTokenAggById = async (bookCatalogShareTokenId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const bookCatalogShareToken = Array.isArray(bookCatalogShareTokenId)
      ? await BookCatalogShareToken.findAll({
          where: {
            id: { [Op.in]: bookCatalogShareTokenId },
            isActive: true,
          },
          include: includes,
        })
      : await BookCatalogShareToken.findOne({
          where: {
            id: bookCatalogShareTokenId,
            isActive: true,
          },
          include: includes,
        });

    if (!bookCatalogShareToken) {
      return null;
    }

    const bookCatalogShareTokenData =
      Array.isArray(bookCatalogShareTokenId) &&
      bookCatalogShareTokenId.length > 0
        ? bookCatalogShareToken.map((item) => item.getData())
        : bookCatalogShareToken.getData();
    await BookCatalogShareToken.getCqrsJoins(bookCatalogShareTokenData);
    return bookCatalogShareTokenData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookCatalogShareTokenAggById",
      err,
    );
  }
};

module.exports = getBookCatalogShareTokenAggById;
