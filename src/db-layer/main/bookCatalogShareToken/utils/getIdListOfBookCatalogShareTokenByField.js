const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { BookCatalogShareToken } = require("models");
const { Op } = require("sequelize");

const getIdListOfBookCatalogShareTokenByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const bookCatalogShareTokenProperties = [
      "id",
      "configName",
      "objectName",
      "objectId",
      "ownerId",
      "peopleOption",
      "tokenPermissions",
      "allowedEmails",
      "expireDate",
    ];

    isValidField = bookCatalogShareTokenProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof BookCatalogShareToken[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let bookCatalogShareTokenIdList =
      await BookCatalogShareToken.findAll(options);

    if (
      !bookCatalogShareTokenIdList ||
      bookCatalogShareTokenIdList.length === 0
    ) {
      throw new NotFoundError(
        `BookCatalogShareToken with the specified criteria not found`,
      );
    }

    bookCatalogShareTokenIdList = bookCatalogShareTokenIdList.map(
      (item) => item.id,
    );
    return bookCatalogShareTokenIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookCatalogShareTokenIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfBookCatalogShareTokenByField;
