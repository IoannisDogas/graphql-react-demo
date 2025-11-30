import { gql, useMutation } from "@apollo/client";
import { useState } from "react";


const UPDATE_BOOK=gql`
mutation UpdateBook($id:ID!,$title:String,$author:String){
updateBook(id:$id,title:$title,author:$author){
id
title
author
}
}`;

const GET_BOOKS=gql`
query GetBooks{
books{
id
title
author
}
}`;

const UpdateBookForm=({book})=>{
    const [isEditining,setIsEditing]=useState(false);
    const[title,setTitle]=useState(book.title);
    const[author,setAuthor]=useState(book.author);

    const [updateBook]=useMutation(UPDATE_BOOK,{
        refetchQueries:[{query:GET_BOOKS}]
    })


const handleTitleChange=(e)=>{
    setTitle(e.target.value);
}

const handleAuthorChange=(e)=>{
    setAuthor(e.target.value);
}

const handleSave=async()=>{
await updateBook({variables:{id:book.id,title,author}})
setIsEditing(false);
};

const handleCancel=()=>{
setIsEditing(false);
setTitle(book.title);
setAuthor(book.author);
};

const handleEdit=()=>{
setIsEditing(true);
};

if(!isEditining){
    return(
        <button  style={{ marginLeft: "10px", cursor: "pointer" }} onClick={handleEdit}>Edit</button>
    )
}

    return(
        <div style={{ marginTop: "10px" }}>
            <input value={title} onChange={handleTitleChange}/>
            <input value={author} onChange={handleAuthorChange}/>
            <button  style={{ cursor: "pointer" }} onClick={handleSave}>Save</button>
            <button   style={{ marginLeft: "10px", cursor: "pointer" }} onClick={handleCancel}>Cancel</button>
        </div>
    )

};

export default UpdateBookForm;