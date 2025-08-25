const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Master record describing a book&#39;s metadata for the bookstore&#39;s catalog. Includes title, author, price, ISBN, publisher, year, description, genre, and customizable metadata. Used for inventory and branch stock tracking in downstream services.
const Book = sequelize.define(
  "book",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    title: {
      // The official title of the book.
      type: DataTypes.STRING,
      allowNull: false,
    },
    author: {
      // Primary author name(s) for the book.
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      // Current list price of the book in default store currency.
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
    },
    isbn: {
      // International Standard Book Number. Guarantees uniqueness if provided.
      type: DataTypes.STRING,
      allowNull: true,
    },
    publisher: {
      // Publisher of the book (if known).
      type: DataTypes.STRING,
      allowNull: true,
    },
    year: {
      // Year of publication, if known.
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    description: {
      // Optional summary or notes for the book.
      type: DataTypes.TEXT,
      allowNull: true,
    },
    genre: {
      // Genre or subject classification for the book.
      type: DataTypes.STRING,
      allowNull: true,
    },
    metadata: {
      // Generic object for extensible/arbitrary data not covered by main schema, e.g. language, tags, edition.
      type: DataTypes.JSONB,
      allowNull: true,
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: true,
    },
  },
  {
    indexes: [
      {
        unique: false,
        fields: ["title"],
      },
      {
        unique: false,
        fields: ["author"],
      },

      {
        unique: true,
        fields: ["isbn"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = Book;
