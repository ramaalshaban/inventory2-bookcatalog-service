const BookCatalogServiceGrpcController = require("./BookCatalogServiceGrpcController");

module.exports = (name, routeName, call, callback) => {
  const grpcController = new BookCatalogServiceGrpcController(
    name,
    routeName,
    call,
    callback,
  );
  return grpcController;
};
