import styles from "./Books.module.css";
import { useState } from "react";
import type { SyntheticEvent, ChangeEvent } from "react";

import type {
  Book,
  UpdateBookFormProps,
  UpdateBookVariables,
} from "../../types/Books";

import { graphqlRequest } from "../../api/graphqlRequest";
import { useBooks } from "../../context/BooksContext";

type UpdateBookData = {
  updateBook: Book | null;
};

const UPDATE_BOOK = `
  mutation UpdateBook($id: ID!, $title: String, $author: String) {
    updateBook(id: $id, title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const UpdateBookForm = ({
  book,
  activeAction,
  setActiveAction,
}: UpdateBookFormProps) => {
  const { fetchBooks } = useBooks();

  const [title, setTitle] = useState<string>(book.title);
  const [author, setAuthor] = useState<string>(book.author);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing =
    activeAction?.type === "update" &&
    activeAction.bookId === book.id;

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() === "" || author.trim() === "") {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const variables: UpdateBookVariables = {
        id: book.id,
        title,
        author,
      };

      await graphqlRequest<UpdateBookData>(UPDATE_BOOK, variables);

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

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleAuthorChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAuthor(e.target.value);
  };

  const handleUpdateClick = () => {
    setActiveAction({
      type: "update",
      bookId: book.id,
    });
  };

  const handleCancel = () => {
    setActiveAction(null);
  };

  if (!isEditing) {
    return (
      <button
        className={styles.updateBookFormButton}
        onClick={handleUpdateClick}
        disabled={activeAction !== null}
      >
        Update
      </button>
    );
  }

  return (
    <>
    <form onSubmit={handleSubmit} className={styles.updateBookFormContainer}>
      <input
        className={`${styles.updateBookFormTitle} ${styles.updateBookFormElement}`} name="title"
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Title"
      />

      <input
        className={`${styles.updateBookFormAuthor} ${ styles.updateBookFormElement}`}
        name="author"
        type="text"
        value={author}
        onChange={handleAuthorChange}
        placeholder="Author"
      />

      <button
        type="submit"
        disabled={loading}
        className={`${styles.updateBookFormSubmitButton} ${styles.updateBookFormElement}`}
      >
        {loading ? "Updating..." : "Update"}
      </button>

      <button
        type="button"
        onClick={handleCancel}
        className={`${styles.updateBookFormCancelButton} ${styles.updateBookFormElement}`}
      >
        Cancel
      </button>

      {error && <span>{error}</span>}
    </form>
    </>
  );
};

export default UpdateBookForm;
