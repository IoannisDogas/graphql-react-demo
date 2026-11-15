
import { gql, useQuery } from "@apollo/client";
import UpdateBookForm from "./UpdateBookForm";
import DeleteConfirmation from "./DeletionConfirmation";
import type {GetBooksData } from "../types/Books";

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

const Books = () => {
  const { loading, error, data } = useQuery<GetBooksData>(GET_BOOKS);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  if (!data || data.books.length === 0) {
    return <p>No books</p>;
  }

  return (
    <ul>
      {data.books.map((book) => (
        <li key={book.id}>
          {book.title} - {book.author}
          <UpdateBookForm book={book} />
          <DeleteConfirmation bookId={book.id} />
        </li>
      ))}
    </ul>
  );
};

export default Books;
