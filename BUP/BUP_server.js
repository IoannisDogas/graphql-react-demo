const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");

// 1. GraphQL Schema

//typeDefs = GraphQL schema (blueprint of the API).

//Book type → Describes the shape of a book object (id, title, author).

//Query type → Defines available read operations. Here, books will return a list of Book objects.

const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  type Mutation {
    addBook(title: String!, author: String!): Book
  }

  type Query {
    books: [Book]
  }
`;

// 2. Mock Data
const books = [
  { id: "1", title: "The Hobbit", author: "J.R.R. Tolkien" },
  { id: "2", title: "1984", author: "George Orwell" },
];

// 3. Resolvers

// Resolvers = functions that actually return data for each field in the schema.

// Here: when a query asks for books, return the books array.

const resolvers = {
  Query: {
    books: () => books,
  },
  Mutation: {
    addBook: (_, args) => {
      const newBook = { id: String(books.length + 1), ...args };
      books.push(newBook);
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

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log(
      `🚀 Server ready at http://localhost:4000${server.graphqlPath}`
    );
  });
}

startServer();
