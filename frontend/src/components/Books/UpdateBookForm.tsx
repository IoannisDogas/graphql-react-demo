import './Books.css';
import { gql, useMutation } from "@apollo/client";
import { useState } from "react";
import type { SyntheticEvent, ChangeEvent } from "react";
import type {UpdateBookFormProps, UpdateBookData,UpdateBookVariables} from "../../types/Books";

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $title: String, $author: String) {
    updateBook(id:$id, title: $title, author: $author) {
    id
      title
      author
    }
  }
`;

const UpdateBookForm = ({ book, activeAction, setActiveAction}: UpdateBookFormProps) => {
  const [title, setTitle] = useState<string>(book.title);
  const [author, setAuthor] = useState<string>(book.author);
  const isEditing=activeAction?.type==='update' && activeAction.bookId===book.id;

  const [updateBook, { loading, error }] = useMutation<
    UpdateBookData,
    UpdateBookVariables
  >(UPDATE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() !== "" && author.trim() !== "") {
      try {
        await updateBook({ variables: { id:book.id, title, author } });
        setActiveAction(null);
      } catch (error) {
        console.error(error);
      }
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
      type:'update',
      bookId:book.id
    });
  };

  const handleCancel = () => {
    setActiveAction(null);
  };

  if (!isEditing) {
    return <button  className='update-book-form-button' onClick={handleUpdateClick} disabled={activeAction!==null && !(activeAction.type !=='update' && activeAction.bookId===book.id)}>Update</button>;
  }

  return (

    <form onSubmit={handleSubmit} className='update-book-form-container'>
      <input className='update-book-form-title update-book-form-element'
        name="title"
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Title"
      />

      <input className='update-book-form-author update-book-form-element'
        name="author"
        type="text"
        value={author}
        onChange={handleAuthorChange}
        placeholder="Author"
      />

      <button type="submit" disabled={loading} className='update-book-form-submit-button update-book-form-element'>
        {loading ? "Updating..." : "Update"}
      </button>

      <button type="button" onClick={handleCancel}className='update-book-form-cancel-button update-book-form-element'>
        Cancel
      </button>

      {error && <span>{error.message}</span>}
    </form>
  );
};

export default UpdateBookForm;
