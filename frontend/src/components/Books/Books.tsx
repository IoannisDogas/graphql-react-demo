
import styles from "./Books.module.css";
import { useState } from "react";
import type { ChangeEvent } from "react";
import type { ActiveAction, UpdateBookVariables,DeleteBookVariables, Book, DeleteBookData,UpdateBookData } from "../../types/Books";
import { useBooks } from "../../context/BooksContext";
import Modal from "../reusableComponents/Modal";
// update start ////////////////////////////////

import { graphqlRequest } from "../../api/graphqlRequest";

const UPDATE_BOOK = `
  mutation UpdateBook($id: ID!, $title: String, $author: String) {
    updateBook(id: $id, title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

// update end ////////////////////////////////

// delete start ////////////////////////////////


const DELETE_BOOK = `
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
    }
  }
`;

// delete end ////////////////////////////////


const Books = () => {
  const { books, loading, error,fetchBooks } = useBooks();
  const [activeAction, setActiveAction] = useState<ActiveAction>(null);
const [selectedBookId, setSelectedBookId] = useState<string>("");


  // update start ////////////////////////////////

  const [title, setTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');


  const handleUpdateRequest = async () => {
       if (title.trim() === "" || author.trim() === "") {
      return false;
    }

    try {
      const variables: UpdateBookVariables = {
        id: selectedBookId,
        title,
        author,
      };

      await graphqlRequest<UpdateBookData>(UPDATE_BOOK, variables);

      setActiveAction(null);
      await fetchBooks();
      return true;
    } catch (error) {
        console.error("Submit failed:", error);
         return false;
    }
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleAuthorChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAuthor(e.target.value);
  };

    const handleUpdate=(id:string,title:string,author:string)=>{
    setActiveAction('update');
    setSelectedBookId(id);
    setTitle(title);
    setAuthor(author);
  }


  // update end ////////////////////////////////


  // delete start ////////////////////////////////


const handleDeleteRequest = async () => {
   try {
      const variables: DeleteBookVariables = {
        id: selectedBookId,
      };

      await graphqlRequest<DeleteBookData>(DELETE_BOOK, variables);

      setActiveAction(null);
      await fetchBooks();
      return true;
    } catch (error) {
     console.error("Delete failed:", error);
  return false;
    } 
  };



  const handleDelete=(id:string)=>{
    setSelectedBookId(id)
    setActiveAction('delete');
  }


// delete end ////////////////////////////////



  const handleCancel=()=>{
    setActiveAction(null);
     setSelectedBookId(''); 
     setTitle('');
    setAuthor('');
  }


  if (loading) return <h3>Loading...</h3>;

  if (error) return <h3>Error: {error}</h3>;

  if (books.length === 0) {
    return <h3>No books</h3>;
  }

  return (
    <>
    <ol className={styles.bookList}>
      {books.map((book) => (
        <li className={styles.book} key={book.id}>
          <p className={styles.bookTitle}>{book.title}</p>
          <p className={styles.bookAuthor}>{book.author}</p>
          <div className={styles.formContainer}>
            <button className={styles.updateBookButton} onClick={()=>handleUpdate(book.id,book.title,book.author)}>Update</button>
             <button className={styles.deleteBookButton} onClick={()=>handleDelete(book.id)}>Delete</button>
          </div>
      
        </li>
      ))}
    </ol>
{activeAction==='update' &&(
<Modal
  title='Update book'
  confirmText = "Update"
  cancelText = "Cancel"
  onConfirm={handleUpdateRequest}
onCancel={handleCancel}
  ><div className={styles.updateBookFormContainer}>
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
      </div></Modal>
)}
{activeAction==='delete' &&
<Modal
title='Delete book'
  confirmText = "Delete"
  cancelText = "Cancel"
  onConfirm={handleDeleteRequest}
  onCancel={handleCancel}
>
<div className={styles.deleteBookFormContainer}>
      <h4>Are you sure, you want to delete this book?</h4>
    </div>
</Modal>
}
    </>
  );
};

export default Books;
