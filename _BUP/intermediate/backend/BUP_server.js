import { resolvers } from "./resolvers.js";
import express from "express";
import { ApolloServer, gql } from "apollo-server-express";
import { fileURLToPath } from "url";
import fs from "fs";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
