import React, { useState } from "react";
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  useQuery,
  useMutation,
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

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!) {
    addBook(title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
    }
  }
`;

// 3. Run the GET_BOOKS query.

function Books() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  const [deleteBook] = useMutation(DELETE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.books.map((book) => (
        <li key={book.id}>
          {book.title} - {book.author}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => deleteBook({ variables: { id: book.id } })}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

// 4. Run the ADD_BOOK query.

const AddBookForm = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const [addBook] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }], // refresh list after adding
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author) return;

    addBook({ variables: { title, author } });
    setTitle("");
    setAuthor("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Book title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button type="submit">Add Book</button>
    </form>
  );
};

// 5a. Render the Books component that queries and displays data.
// 5b. Render the AddBookForm component that adds new books.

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
