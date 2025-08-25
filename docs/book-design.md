# Service Design Specification - Object Design for book

**inventory-bookcatalog-service** documentation

## Document Overview

This document outlines the object design for the `book` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## book Data Object

### Object Overview

**Description:** Master record describing a book&#39;s metadata for the bookstore&#39;s catalog. Includes title, author, price, ISBN, publisher, year, description, genre, and customizable metadata. Used for inventory and branch stock tracking in downstream services.

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** Yes — If enabled, anonymous users may access this object’s data depending on route-level rules.

### Properties Schema

| Property      | Type    | Required | Description                                                                                            |
| ------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `title`       | String  | Yes      | The official title of the book.                                                                        |
| `author`      | String  | Yes      | Primary author name(s) for the book.                                                                   |
| `price`       | Double  | Yes      | Current list price of the book in default store currency.                                              |
| `isbn`        | String  | No       | International Standard Book Number. Guarantees uniqueness if provided.                                 |
| `publisher`   | String  | No       | Publisher of the book (if known).                                                                      |
| `year`        | Integer | No       | Year of publication, if known.                                                                         |
| `description` | Text    | No       | Optional summary or notes for the book.                                                                |
| `genre`       | String  | No       | Genre or subject classification for the book.                                                          |
| `metadata`    | Object  | No       | Generic object for extensible/arbitrary data not covered by main schema, e.g. language, tags, edition. |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Auto Update Properties

`title` `author` `price` `isbn` `publisher` `year` `description` `genre` `metadata`

An update crud route created with the option `Auto Params` enabled will automatically update these properties with the provided values in the request body.
If you want to update any property in your own business logic not by user input, you can set the `Allow Auto Update` option to false.
These properties will be added to the update route's body parameters and can be updated by the user if any value is provided in the request body.

### Elastic Search Indexing

`title` `author` `isbn` `genre`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`title` `author` `isbn`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Unique Properties

`isbn`

Unique properties are enforced to have distinct values across all instances of the data object, preventing duplicate entries.
Note that a unique property is automatically indexed in the database so you will not need to set the `Indexed in DB` option.

### Cache Select Properties

`title` `author` `isbn`

Cache select properties are used to collect data from Redis entity cache with a different key than the data object id.
This allows you to cache data that is not directly related to the data object id, but a frequently used filter.

### Secondary Key Properties

`isbn`

Secondary key properties are used to create an additional indexed identifiers for the data object, allowing for alternative access patterns.
Different than normal indexed properties, secondary keys will act as primary keys and Mindbricks will provide automatic secondary key db utility functions to access the data object by the secondary key.

### Filter Properties

`title` `author` `price` `isbn` `publisher` `year` `description` `genre`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as route parameters in the listing CRUD routes that have "Auto Params" enabled.

- **title**: String has a filter named `title`

- **author**: String has a filter named `author`

- **price**: Double has a filter named `price`

- **isbn**: String has a filter named `isbn`

- **publisher**: String has a filter named `publisher`

- **year**: Integer has a filter named `year`

- **description**: Text has a filter named `description`

- **genre**: String has a filter named `genre`
