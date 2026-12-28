
import styles from "./AddBookForm.module.css";
import { useState } from "react";
import type { SyntheticEvent, ChangeEvent } from "react";
import type { Book, AddBookVariables } from "../../types/Books";
import { graphqlRequest } from "../../api/graphqlRequest";
import { useBooks } from "../../context/BooksContext";

type AddBookData = {
  addBook: Book;
};

const ADD_BOOK = `
  mutation AddBook($title: String!, $author: String!) {
    addBook(title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const AddBookForm = () => {
  const { fetchBooks } = useBooks();

  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() === "" || author.trim() === "") {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const variables: AddBookVariables = {
        title,
        author,
      };

      await graphqlRequest<AddBookData>(ADD_BOOK, variables);

      setTitle("");
      setAuthor("");

      await fetchBooks();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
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

  return (
    <form onSubmit={handleSubmit} className={styles.addBookFormContainer}>
      <input
        className={`${styles.addBookFormTitle}  ${styles.addBookFormElement}`}
        type="text"
        name="title"
        placeholder="Title"
        value={title}
        onChange={handleTitleChange}
      />

      <input
        className={`${styles.addBookFormAuthor}  ${styles.addBookFormElement}`}
        type="text"
        name="author"
        placeholder="Author"
        value={author}
        onChange={handleAuthorChange}
      />

      <button
        type="submit"
        disabled={loading}
        className={`${styles.addBookFormSubmitButton}  ${styles.addBookFormElement}`}
      >
        {loading ? "Adding book..." : "Add book"}
      </button>

      {error && <p>{error}</p>}
    </form>
  );
};

export default AddBookForm;
