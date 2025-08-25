const { HttpServerError } = require("common");

const { BookCatalogShareToken } = require("models");
const { Op } = require("sequelize");

const updateBookCatalogShareTokenByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await BookCatalogShareToken.update(dataClause, options);
    const bookCatalogShareTokenIdList = rows.map((item) => item.id);
    return bookCatalogShareTokenIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingBookCatalogShareTokenByIdList",
      err,
    );
  }
};

module.exports = updateBookCatalogShareTokenByIdList;
