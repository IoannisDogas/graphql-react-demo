import { resolvers } from "./resolvers.js";
import express from "express";
import { ApolloServer, gql } from "apollo-server-express";
import { fileURLToPath } from "url";
import fs from "fs";
import path from "path";

// 1. Load schema from schema.graphql

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const typeDefs = gql(
  fs.readFileSync(path.join(__dirname, "schema.graphql"), "utf-8"),
);

// 2. start apollo server

// Creates an Express app.

// Creates an Apollo Server with our schema and resolvers.

// Starts it on port 4000.

// The API endpoint becomes: http://localhost:4000/graphql.

const startServer = async () => {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log(
      `🚀 Server ready at http://localhost:4000${server.graphqlPath}`,
    );
  });
};

startServer();
