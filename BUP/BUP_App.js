import React from "react";
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  useQuery,
  gql,
} from "@apollo/client";

// 1. Tell Apollo Client where the GraphQL server is (server.js runs here).
const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
});

// 2. GraphQL query → Ask for id, title, and author from the books query defined in server.js

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

// 3. Run the GET_BOOKS query.

function Books() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.books.map((book) => (
        <li key={book.id}>
          <strong>{book.title}</strong> — {book.author}
        </li>
      ))}
    </ul>
  );
}

// 4. Render the Books component that queries and displays data.
function App() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: "20px" }}>
        <h1>📚 My Book List</h1>
        <Books />
      </div>
    </ApolloProvider>
  );
}

export default App;
