const { UpdateBookManager } = require("managers");
const { z } = require("zod");

const BookCatalogMcpController = require("../../BookCatalogServiceMcpController");

class UpdateBookMcpController extends BookCatalogMcpController {
  constructor(params) {
    super("updateBook", "updatebook", params);
    this.dataName = "book";
    this.crudType = "update";
  }

  createApiManager() {
    return new UpdateBookManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        book: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            title: z
              .string()
              .max(255)
              .describe("The official title of the book."),
            author: z
              .string()
              .max(255)
              .describe("Primary author name(s) for the book."),
            price: z
              .number()
              .describe(
                "Current list price of the book in default store currency.",
              ),
            isbn: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe(
                "International Standard Book Number. Guarantees uniqueness if provided.",
              ),
            publisher: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Publisher of the book (if known)."),
            year: z
              .number()
              .int()
              .optional()
              .nullable()
              .describe("Year of publication, if known."),
            description: z
              .string()
              .optional()
              .nullable()
              .describe("Optional summary or notes for the book."),
            genre: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Genre or subject classification for the book."),
            metadata: z
              .object()
              .optional()
              .nullable()
              .describe(
                "Generic object for extensible/arbitrary data not covered by main schema, e.g. language, tags, edition.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Master record describing a book's metadata for the bookstore's catalog. Includes title, author, price, ISBN, publisher, year, description, genre, and customizable metadata. Used for inventory and branch stock tracking in downstream services.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      bookId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be updated",
        ),

      title: z
        .string()
        .max(255)
        .optional()
        .describe("The official title of the book."),

      author: z
        .string()
        .max(255)
        .optional()
        .describe("Primary author name(s) for the book."),

      price: z
        .number()
        .optional()
        .describe("Current list price of the book in default store currency."),

      isbn: z
        .string()
        .max(255)
        .optional()
        .describe(
          "International Standard Book Number. Guarantees uniqueness if provided.",
        ),

      publisher: z
        .string()
        .max(255)
        .optional()
        .describe("Publisher of the book (if known)."),

      year: z
        .number()
        .int()
        .optional()
        .describe("Year of publication, if known."),

      description: z
        .string()
        .optional()
        .describe("Optional summary or notes for the book."),

      genre: z
        .string()
        .max(255)
        .optional()
        .describe("Genre or subject classification for the book."),

      metadata: z
        .object({})
        .optional()
        .describe(
          "Generic object for extensible/arbitrary data not covered by main schema, e.g. language, tags, edition.",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "updateBook",
    description: "Update an existing book record in the catalog.",
    parameters: UpdateBookMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const updateBookMcpController = new UpdateBookMcpController(mcpParams);
      try {
        const result = await updateBookMcpController.processRequest();
        //return UpdateBookMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
