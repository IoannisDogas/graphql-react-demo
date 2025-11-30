import { gql, useMutation } from "@apollo/client";
import { useState } from "react";


const GET_BOOKS=gql`
query GetBooks{
books{
id
title
author
}
}`;

const DELETE_BOOK=gql`
mutation DeleteBook($id:ID!){
deleteBook(id:$id){
id,
title
author
}
}`;

const DeletionConfirmation=({bookId})=>{
    const [confirmDeletion,setConfirmDeletion]=useState(false);

 const [deleteBook]=useMutation(DELETE_BOOK,{
    refetchQueries:[{query:GET_BOOKS}]
 });

const handleDeletionPrompt=()=>{
setConfirmDeletion(true);
};

const handleCancelDeletion=()=>{
    setConfirmDeletion(false);
}

const handleDelete = async () => {
  try {
    await deleteBook({ variables: { id: bookId } });
    setConfirmDeletion(false); 
  } catch (err) {
    console.error("Failed to delete:", err);
  }
};

return (
  <div>
    {confirmDeletion ? (
      <>
        <p>Are you sure you want to delete this book?</p>
        <button onClick={handleCancelDeletion}>No</button>
        <button onClick={handleDelete} style={{ marginLeft: "10px" }}>
          Yes
        </button>
      </>
    ) : (
      <button onClick={handleDeletionPrompt} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    )}
  </div>
);


}

export default DeletionConfirmation;