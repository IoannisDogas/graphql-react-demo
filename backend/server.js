const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const fs = require("fs");
const path = require("path");

// Load schema from schema.graphql
const typeDefs = gql(
  fs.readFileSync(path.join(__dirname, "schema.graphql"), "utf8")
);

// Utility functions to read/write JSON file
const loadBooks = () => {
  const data = fs.readFileSync(path.join(__dirname, "books.json"));
  return JSON.parse(data);
};

const saveBooks = (books) => {
  fs.writeFileSync(
    path.join(__dirname, "books.json"),
    JSON.stringify(books, null, 2)
  );
};

// 3. Resolvers

// Resolvers = functions that actually return data for each field in the schema.

// Here: when a query asks for books, return the books array.

const resolvers = {
  Query: {
    books: () => loadBooks(),
  },
  Mutation: {
    addBook: (_, args) => {
      const books = loadBooks();
      const newBook = { id: String(books.length + 1), ...args };
      books.push(newBook);
      saveBooks(books);
      return newBook;
    },
  },
};

// 4. start apollo server

// Creates an Express app.

// Creates an Apollo Server with our schema and resolvers.

// Starts it on port 4000.

// The API endpoint becomes: http://localhost:4000/graphql.

async function startServer() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log(
      `🚀 Server ready at http://localhost:4000${server.graphqlPath}`
    );
  });
}

startServer();
