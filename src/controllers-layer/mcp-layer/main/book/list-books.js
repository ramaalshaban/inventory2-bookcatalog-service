const { ListBooksManager } = require("managers");
const { z } = require("zod");

const BookCatalogMcpController = require("../../BookCatalogServiceMcpController");

class ListBooksMcpController extends BookCatalogMcpController {
  constructor(params) {
    super("listBooks", "listbooks", params);
    this.dataName = "books";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListBooksManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        books: z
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
          )
          .array(),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {};
  }
}

module.exports = (headers) => {
  return {
    name: "listBooks",
    description:
      "List and search books by title, author, genre, ISBN, price, publisher, or year; supports filtering and bulk browsing.",
    parameters: ListBooksMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listBooksMcpController = new ListBooksMcpController(mcpParams);
      try {
        const result = await listBooksMcpController.processRequest();
        //return ListBooksMcpController.getOutputSchema().parse(result);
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
