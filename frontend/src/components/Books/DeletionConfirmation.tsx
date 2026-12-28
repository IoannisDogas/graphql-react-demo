import styles from "./Books.module.css";
import { useState } from "react";
import type { SyntheticEvent } from "react";

import type {
  Book,
  DeleteConfirmationProps,
  DeleteBookVariables,
} from "../../types/Books";

import { graphqlRequest } from "../../api/graphqlRequest";
import { useBooks } from "../../context/BooksContext";

type DeleteBookData = {
  deleteBook: Book | null;
};

const DELETE_BOOK = `
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
    }
  }
`;

const DeleteConfirmation = ({
  bookId,
  activeAction,
  setActiveAction,
}: DeleteConfirmationProps) => {
  const { fetchBooks } = useBooks();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const deleteIt =
    activeAction?.type === "delete" &&
    activeAction.bookId === bookId;

  const handleDeleteButton = () => {
    setActiveAction({
      type: "delete",
      bookId,
    });
  };

  const handleCancel = () => {
    setActiveAction(null);
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const variables: DeleteBookVariables = {
        id: bookId,
      };

      await graphqlRequest<DeleteBookData>(DELETE_BOOK, variables);

      setActiveAction(null);
      await fetchBooks();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!deleteIt) {
    return (
      <button
        className={styles.deleteBookFormButton}
        onClick={handleDeleteButton}
        disabled={activeAction !== null}
      >
        Delete
      </button>
    );
  }

  return (
    <>
    <form onSubmit={handleSubmit} className={styles.deleteBookFormContainer}>
      <h4>Are you sure, you want to delete this book?</h4>

      <button
        type="submit"
        disabled={loading}
        className={styles.deleteBookFormDeleteButton}>
        {loading ? "Deleting..." : "Delete"}
      </button>

      <button
        type="button"
        onClick={handleCancel}
        className={styles.deleteBookFormCancelButton}
      >
        Cancel
      </button>

      {error && <p>{error}</p>}
    </form>
    </>
  );
};

export default DeleteConfirmation;