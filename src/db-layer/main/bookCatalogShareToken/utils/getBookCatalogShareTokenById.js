const { HttpServerError } = require("common");

let { BookCatalogShareToken } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getBookCatalogShareTokenById = async (bookCatalogShareTokenId) => {
  try {
    const bookCatalogShareToken = Array.isArray(bookCatalogShareTokenId)
      ? await BookCatalogShareToken.findAll({
          where: {
            id: { [Op.in]: bookCatalogShareTokenId },
            isActive: true,
          },
        })
      : await BookCatalogShareToken.findOne({
          where: {
            id: bookCatalogShareTokenId,
            isActive: true,
          },
        });

    if (!bookCatalogShareToken) {
      return null;
    }
    return Array.isArray(bookCatalogShareTokenId)
      ? bookCatalogShareToken.map((item) => item.getData())
      : bookCatalogShareToken.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookCatalogShareTokenById",
      err,
    );
  }
};

module.exports = getBookCatalogShareTokenById;
