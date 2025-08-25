const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const bookMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  title: { type: "keyword", index: true },
  author: { type: "keyword", index: true },
  price: { type: "double", index: false },
  isbn: { type: "keyword", index: true },
  publisher: { type: "keyword", index: false },
  year: { type: "integer", index: false },
  description: { type: "text", index: false },
  genre: { type: "keyword", index: true },
  metadata: { type: "object", enabled: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const bookCatalogShareTokenMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  configName: { type: "keyword", index: true },
  objectName: { type: "keyword", index: true },
  objectId: { type: "keyword", index: true },
  ownerId: { type: "keyword", index: true },
  peopleOption: { type: "keyword", index: true },
  tokenPermissions: { type: "keyword", index: true },
  allowedEmails: { type: "keyword", index: true },
  expireDate: { type: "date", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping("book", bookMapping);
    await new ElasticIndexer("book").updateMapping(bookMapping);
    ElasticIndexer.addMapping(
      "bookCatalogShareToken",
      bookCatalogShareTokenMapping,
    );
    await new ElasticIndexer("bookCatalogShareToken").updateMapping(
      bookCatalogShareTokenMapping,
    );
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
