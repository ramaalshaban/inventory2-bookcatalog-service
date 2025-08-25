const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "inventory - bookCatalog",
    brand: {
      name: "inventory",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "bookCatalog",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "Book",
        description:
          "Master record describing a book&#39;s metadata for the bookstore&#39;s catalog. Includes title, author, price, ISBN, publisher, year, description, genre, and customizable metadata. Used for inventory and branch stock tracking in downstream services.",
        reference: {
          tableName: "book",
          properties: [
            {
              name: "title",
              type: "String",
            },

            {
              name: "author",
              type: "String",
            },

            {
              name: "price",
              type: "Double",
            },

            {
              name: "isbn",
              type: "String",
            },

            {
              name: "publisher",
              type: "String",
            },

            {
              name: "year",
              type: "Integer",
            },

            {
              name: "description",
              type: "Text",
            },

            {
              name: "genre",
              type: "String",
            },

            {
              name: "metadata",
              type: "Object",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/books/{bookId}",
            title: "getBook",
            query: [],

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "POST",
            url: "/books",
            title: "createBook",
            query: [],

            body: {
              type: "json",
              content: {
                title: "String",
                author: "String",
                price: "Double",
                isbn: "String",
                publisher: "String",
                year: "Integer",
                description: "Text",
                genre: "String",
                metadata: "Object",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: false,
            method: "PATCH",
            url: "/books/{bookId}",
            title: "updateBook",
            query: [],

            body: {
              type: "json",
              content: {
                title: "String",
                author: "String",
                price: "Double",
                isbn: "String",
                publisher: "String",
                year: "Integer",
                description: "Text",
                genre: "String",
                metadata: "Object",
              },
            },

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "DELETE",
            url: "/books/{bookId}",
            title: "deleteBook",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/books",
            title: "listBooks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "BookCatalogShareToken",
        description:
          "A data object that stores the share tokens for tokenized access to shared objects.",
        reference: {
          tableName: "bookCatalogShareToken",
          properties: [
            {
              name: "configName",
              type: "String",
            },

            {
              name: "objectName",
              type: "String",
            },

            {
              name: "objectId",
              type: "ID",
            },

            {
              name: "ownerId",
              type: "ID",
            },

            {
              name: "peopleOption",
              type: "String",
            },

            {
              name: "tokenPermissions",
              type: "",
            },

            {
              name: "allowedEmails",
              type: "",
            },

            {
              name: "expireDate",
              type: "Date",
            },
          ],
        },
        endpoints: [],
      },
    ],
  };

  inject(app, config);
};
