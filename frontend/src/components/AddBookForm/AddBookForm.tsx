import './AddBookForm.css';
import { gql, useMutation } from "@apollo/client";
import { useState } from "react";
import type { SyntheticEvent,ChangeEvent } from "react";
import type { Book,AddBookVariables } from "../../types/Books";


const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!) {
    addBook(title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const AddBookForm = () => {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  const [addBook, { loading, error }] = useMutation<
    { addBook: Book },
    AddBookVariables
  >(ADD_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() !== "" && author.trim() !== "") {
      try {
        await addBook({
          variables: { title, author },
        });

        setAuthor("");
        setTitle("");
      } catch (error) {
        console.error(`Error submitting: ${error}`);
      }
    }
  };


  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
  setTitle(e.target.value);
};

const handleAuthorChange = (e: ChangeEvent<HTMLInputElement>) => {
  setAuthor(e.target.value);
};

  return (
    <form onSubmit={handleSubmit} className="add-book-form-container">
      <input className="add-book-form-title add-book-form-element"
        type="text"
        name="title"
        placeholder="Title"
        value={title}
        onChange={handleTitleChange}
      />

      <input className="add-book-form-author add-book-form-element"
        type="text"
        name="author"
        placeholder="Author"
        value={author}
        onChange={handleAuthorChange}
      />

      <button type="submit" disabled={loading} className="add-book-form-submit-button add-book-form-element">
        {loading ? "Adding book..." : "Add book"}
      </button>

      {error && <p>{error.message}</p>}
    </form>
  );
};

export default AddBookForm;
