
import { gql, useMutation } from "@apollo/client";
import { useState } from "react";
import type { SyntheticEvent, ChangeEvent } from "react";
import type {UpdateBookFormProps, UpdateBookData,UpdateBookVariables} from "../types/Books";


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

const UpdateBookForm = ({ book }: UpdateBookFormProps) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [title, setTitle] = useState<string>(book.title);
  const [author, setAuthor] = useState<string>(book.author);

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
        setIsEditing(false);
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
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (!isEditing) {
    return <button onClick={handleUpdateClick}>Update</button>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Title"
      />

      <input
        name="author"
        type="text"
        value={author}
        onChange={handleAuthorChange}
        placeholder="Author"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Updating..." : "Update"}
      </button>

      <button type="button" onClick={handleCancel}>
        Cancel
      </button>

      {error && <span>{error.message}</span>}
    </form>
  );
};

export default UpdateBookForm;
