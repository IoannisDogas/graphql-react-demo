import './Books.css';
import { gql, useQuery } from "@apollo/client";
import UpdateBookForm from "./UpdateBookForm";
import DeleteConfirmation from "./DeletionConfirmation";
import type {GetBooksData,ActiveAction } from "../../types/Books";
import { useState } from 'react';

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
const [activeAction,setActiveAction]=useState<ActiveAction>(null);

  const { loading, error, data } = useQuery<GetBooksData>(GET_BOOKS);

  if (loading) return <h3>Loading...</h3>;

  if (error) return <h3>Error: {error.message}</h3>;

  if (!data || data.books.length === 0) {
    return <h3>No books</h3>;
  }

  console.log(`activeAction`,activeAction);

  return (
    <ol className='book-list'>
      {data.books.map((book) => (
        <li className='book' key={book.id}>
          <p className='book-title'>{book.title}</p>
           <p className='book-author'>{book.author}</p>
           <div className='form-container'>
          <UpdateBookForm book={book} activeAction={activeAction} setActiveAction={setActiveAction} />
          <DeleteConfirmation bookId={book.id} activeAction={activeAction} setActiveAction={setActiveAction} />
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Books;
