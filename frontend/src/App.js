import "./App.css";
import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";
import Books from "./components/Books/Books";
import AddBookForm from "./components/AddBookForm/AddBookForm";
// 1. Tell Apollo Client where the GraphQL server is (server.js runs here).

const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
});

// 2a. Render the Books component that queries and displays data.
// 2b. Render the AddBookForm component that adds new books.

const App = () => {
  return (
    <ApolloProvider client={client}>
      <div className="app-container">
        <h1 className="heading">📚 My Book List</h1>
        <AddBookForm />
        <Books />
      </div>
    </ApolloProvider>
  );
};

export default App;
