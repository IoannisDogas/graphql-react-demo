
import styles from "./Books.module.css";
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
    <ol className={styles.bookList}>
      {books.map((book) => (
        <li className={styles.book} key={book.id}>
          <p className={styles.bookTitle}>{book.title}</p>
          <p className={styles.bookAuthor}>{book.author}</p>

          <div className={styles.formContainer}>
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
