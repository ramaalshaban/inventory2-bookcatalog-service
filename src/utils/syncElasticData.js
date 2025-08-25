const { getBookById, getIdListOfBookByField } = require("dbLayer");
const {
  getBookCatalogShareTokenById,
  getIdListOfBookCatalogShareTokenByField,
} = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexBookData = async () => {
  const bookIndexer = new ElasticIndexer("book", { isSilent: true });
  console.log("Starting to update indexes for Book");

  const idList = (await getIdListOfBookByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getBookById(chunk);
    if (dataList.length) {
      await bookIndexer.indexBulkData(dataList);
      await bookIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexBookCatalogShareTokenData = async () => {
  const bookCatalogShareTokenIndexer = new ElasticIndexer(
    "bookCatalogShareToken",
    { isSilent: true },
  );
  console.log("Starting to update indexes for BookCatalogShareToken");

  const idList =
    (await getIdListOfBookCatalogShareTokenByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getBookCatalogShareTokenById(chunk);
    if (dataList.length) {
      await bookCatalogShareTokenIndexer.indexBulkData(dataList);
      await bookCatalogShareTokenIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexBookData();
    console.log("Book agregated data is indexed, total books:", dataCount);
  } catch (err) {
    console.log("Elastic Index Error When Syncing Book data", err.toString());
  }

  try {
    const dataCount = await indexBookCatalogShareTokenData();
    console.log(
      "BookCatalogShareToken agregated data is indexed, total bookCatalogShareTokens:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing BookCatalogShareToken data",
      err.toString(),
    );
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
