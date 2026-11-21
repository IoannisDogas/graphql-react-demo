import './Books.css';
import { gql, useMutation } from "@apollo/client";
import { useState } from "react";
import type { SyntheticEvent } from "react";
import type {DeleteConfirmationProps,DeleteBookData,DeleteBookVariables } from "../../types/Books";



const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
    }
  }
`;

const DeleteConfirmation = ({ bookId }: DeleteConfirmationProps) => {
  const [deleteIt, setDeleteIt] = useState<boolean>(false);

  const handleDeleteButton = () => {
    setDeleteIt(true);
  };

  const handleCancel = () => {
    setDeleteIt(false);
  };

  const [deleteBook, { loading, error }] = useMutation<
    DeleteBookData,
    DeleteBookVariables
  >(DELETE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await deleteBook({ variables: { id: bookId } });
      setDeleteIt(false);
    } catch (error) {
      console.error(error);
    }
  };

  if (!deleteIt) {
    return <button  className='delete-book-form-wrapper' onClick={handleDeleteButton}>Delete</button>;
  }

  return (

    <form onSubmit={handleSubmit} className='delete-book-form-container'>
      <p>Are you sure?</p>

      <button type="submit" disabled={loading} className='delete-book-form-delete-button'>
        {loading ? "Deleting..." : "Delete"}
      </button>

      <button type="button" onClick={handleCancel} className='delete-book-form-cancel-button'>
        Cancel
      </button>

      {error && <p>{error.message}</p>}
    </form>

  );
};

export default DeleteConfirmation;
