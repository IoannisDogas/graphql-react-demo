import { resolvers } from "./BUP_resolvers";
const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const fs = require("fs");
const path = require("path");

// 1. Load schema from schema.graphql
const typeDefs = gql(
  fs.readFileSync(path.join(__dirname, "schema.graphql"), "utf8")
);

// 2. start apollo server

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
