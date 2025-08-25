module.exports = {
  BookCatalogServiceManager: require("./service-manager/BookCatalogServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // Book Db Object
  GetBookManager: require("./main/book/get-book"),
  CreateBookManager: require("./main/book/create-book"),
  UpdateBookManager: require("./main/book/update-book"),
  DeleteBookManager: require("./main/book/delete-book"),
  ListBooksManager: require("./main/book/list-books"),
  // BookCatalogShareToken Db Object
};
