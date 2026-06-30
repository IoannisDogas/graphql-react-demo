import { gql, useMutation } from "@apollo/client";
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

const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $title: String, $author: String) {
    updateBook(id: $id, title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const UpdateBookForm = ({ book }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);

  const [updateBook, { loading, error }] = useMutation(UPDATE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAuthorChange = (e) => {
    setAuthor(e.target.value);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setTitle(book.title);
    setAuthor(book.author);
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (title.trim() === "" || author.trim() === "") {
      return;
    }

    try {
      await updateBook({
        variables: {
          id: book.id,
          title,
          author,
        },
      });

      setIsEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (!isEditing) {
    return (
      <button
        style={{ marginLeft: "10px", cursor: "pointer" }}
        onClick={handleEdit}
      >
        Edit
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: "10px",
        display: "flex",
        gap: "10px",
        alignItems: "center",
      }}
    >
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

      <button
        type="button"
        onClick={handleCancel}
        disabled={loading}
      >
        Cancel
      </button>

      {error && (
        <span style={{ color: "red" }}>
          {error.message}
        </span>
      )}
    </form>
  );
};

export default UpdateBookForm;