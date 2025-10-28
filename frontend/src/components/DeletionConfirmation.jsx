import { useMutation, gql } from "@apollo/client";
import { useState } from "react";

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

const DeletionConfirmation = ({ bookId }) => {
  const [confirmDeletion, setConfirmDeletion] = useState(false);

  const [deleteBook] = useMutation(DELETE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleDeletionPrompt = () => {
    setConfirmDeletion(true);
  };

  const handleCancelDeletion = () => {
    setConfirmDeletion(false);
  };

  let render = (
    <div>
      <button
        style={{ marginLeft: "10px", cursor: "pointer" }}
        onClick={handleDeletionPrompt}
      >
        Delete
      </button>
    </div>
  );

  if (confirmDeletion) {
    render = (
      <div
        style={{
          border: "2px solid red",
          padding: "5px",
          width: "fit-content",
        }}
      >
        <p>Are you sure you want to delete this book?</p>
        <button style={{ cursor: "pointer" }} onClick={handleCancelDeletion}>
          No
        </button>
        <button
          style={{ marginLeft: "10px", cursor: "pointer" }}
          onClick={() => deleteBook({ variables: { id: bookId } })}
        >
          Yes
        </button>
      </div>
    );
  }

  return render;
};

export default DeletionConfirmation;
