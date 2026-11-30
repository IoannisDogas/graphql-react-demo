import './Books.css';
import { gql, useMutation } from "@apollo/client";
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

const DeleteConfirmation = ({ bookId, activeAction, setActiveAction }: DeleteConfirmationProps) => {

  const deleteIt=activeAction?.type==='delete'&& activeAction?.bookId===bookId;

  const handleDeleteButton = () => {
    setActiveAction({
      type:'delete',
      bookId:bookId
    });
  };

  const handleCancel = () => {
    setActiveAction(null);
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
      setActiveAction(null);
    } catch (error) {
      console.error(error);
    }
  };

  if (!deleteIt) {
    return <button  className='delete-book-form-button' onClick={handleDeleteButton} disabled={activeAction!==null && !(activeAction.type !=='delete' && activeAction.bookId===bookId)}>Delete</button>;
  }

  return (

    <form onSubmit={handleSubmit} className='delete-book-form-container'>
      <h4>Are you sure, you want to delete this book?</h4>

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
