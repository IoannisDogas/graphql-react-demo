
import "./Books.css";
import { useState } from "react";
import UpdateBookForm from "./UpdateBookForm";
import DeleteConfirmation from "./DeletionConfirmation";
import type { ActiveAction } from "../../types/Books";
import { useBooks } from "../../context/BooksContext";

const Books = () => {
  const { books, loading, error } = useBooks();

  const [activeAction, setActiveAction] = useState<ActiveAction>(null);

  if (loading) return <h3>Loading...</h3>;

  if (error) return <h3>Error: {error}</h3>;

  if (books.length === 0) {
    return <h3>No books</h3>;
  }

  return (
    <ol className="book-list">
      {books.map((book) => (
        <li className="book" key={book.id}>
          <p className="book-title">{book.title}</p>
          <p className="book-author">{book.author}</p>

          <div className="form-container">
            <UpdateBookForm
              book={book}
              activeAction={activeAction}
              setActiveAction={setActiveAction}
            />

            <DeleteConfirmation
              bookId={book.id}
              activeAction={activeAction}
              setActiveAction={setActiveAction}
            />
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Books;
