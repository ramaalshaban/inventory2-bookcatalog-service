const { CreateBookManager } = require("managers");
const { z } = require("zod");

const BookCatalogMcpController = require("../../BookCatalogServiceMcpController");

class CreateBookMcpController extends BookCatalogMcpController {
  constructor(params) {
    super("createBook", "createbook", params);
    this.dataName = "book";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateBookManager(this.request, "mcp");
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
      title: z.string().max(255).describe("The official title of the book."),

      author: z
        .string()
        .max(255)
        .describe("Primary author name(s) for the book."),

      price: z
        .number()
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
    name: "createBook",
    description: "Create a new book record in the catalog.",
    parameters: CreateBookMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createBookMcpController = new CreateBookMcpController(mcpParams);
      try {
        const result = await createBookMcpController.processRequest();
        //return CreateBookMcpController.getOutputSchema().parse(result);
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
