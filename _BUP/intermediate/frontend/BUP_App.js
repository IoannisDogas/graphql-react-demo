import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import Books from "./components/BUP_Books";
import AddBookForm from "./components/BUP_AddBookForm";

// 1. Tell Apollo Client where the GraphQL server is (server.js runs here).
const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
});

// 2a. Render the Books component that queries and displays data.
// 2b. Render the AddBookForm component that adds new books.

function App() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: "20px" }}>
        <h1>📚 My Book List</h1>
        <Books />
        <AddBookForm />
      </div>
    </ApolloProvider>
  );
}

export default App;
