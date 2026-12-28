import express from "express";
import cors from "cors";
import { graphql, buildSchema } from "graphql";
import { resolvers } from "./resolvers.js";
import { fileURLToPath } from "url";
import fs from "fs";
import path from "path";

// Get the current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Load and build the GraphQL schema
const schema = buildSchema(
  fs.readFileSync(path.join(__dirname, "schema.graphql"), "utf-8"),
);

// 2. Create the Express application
const app = express();

// 3. Middleware
app.use(cors());
app.use(express.json());

// 4. GraphQL endpoint
app.post("/graphql", async (req, res) => {
  const { query, variables } = req.body;

  try {
    const result = await graphql({
      schema,
      source: query,
      rootValue: {
        books: resolvers.Query.books,
        addBook: resolvers.Mutation.addBook,
        deleteBook: resolvers.Mutation.deleteBook,
        updateBook: resolvers.Mutation.updateBook,
      },
      variableValues: variables,
    });

    res.json(result);
  } catch (error) {
    console.error("GraphQL server error:", error);
    res.status(500).json({
      errors: [{ message: "Internal server error" }],
    });
  }
});

// 5. Start the server
const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server ready at http://localhost:${PORT}/graphql`);
});
