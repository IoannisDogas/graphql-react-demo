import './Books.css';
import { gql, useQuery } from "@apollo/client";
import UpdateBookForm from "./UpdateBookForm";
import DeleteConfirmation from "./DeletionConfirmation";
import type {GetBooksData } from "../../types/Books";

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

  if (loading) return <h3>Loading...</h3>;

  if (error) return <h3>Error: {error.message}</h3>;

  if (!data || data.books.length === 0) {
    return <h3>No books</h3>;
  }

  return (
    <ol className='book-list'>
      {data.books.map((book) => (
        <li className='book' key={book.id}>
          <p className='book-title'>{book.title}</p>
           <p className='book-author'>{book.author}</p>
           <div className='buttons-container'>
          <UpdateBookForm book={book} />
          <DeleteConfirmation bookId={book.id} />
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Books;
