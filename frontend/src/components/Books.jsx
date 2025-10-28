import { useQuery, useMutation, gql } from "@apollo/client";

// 1. GraphQL query → Ask for id, title, and author from the books query defined in server.js

const GET_BOOKS = gql`
  query GetBooks {
    books {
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

// 2. Run the GET_BOOKS query.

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
            onClick={() => deleteBook({ variables: { id: book.id } })}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Books;
