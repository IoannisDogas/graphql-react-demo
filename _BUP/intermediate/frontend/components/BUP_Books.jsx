import { useQuery, gql } from "@apollo/client";
import DeletionConfirmation from "./BUP_DeletionConfirmation";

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
// 2. Run the GET_BOOKS query.

function Books() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.books.map((book) => (
        <li key={book.id}>
          {book.title} - {book.author}
          <DeletionConfirmation bookId={book.id} />
        </li>
      ))}
    </ul>
  );
}

export default Books;
