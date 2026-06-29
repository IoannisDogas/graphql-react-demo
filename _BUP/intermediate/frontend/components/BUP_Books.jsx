import { gql, useQuery } from "@apollo/client";
import DeletionConfirmation from "./DeletionConfirmation";
import UpdateBookForm from "./UpdateBookForm";

// 1. GraphQL query → Ask for id, title, and author from the books query defined in server.js

const GET_BOOKS=gql`
query GetBooks{
books{
id
title
author
}
}
`;



// 2. Run the GET_BOOKS query.

const Books=()=>{

const {loading,error,data}=useQuery(GET_BOOKS);

if(loading) return <p>loading...</p>

if(error) return <p>error {error.message}</p>;

if(data.books.length===0){
     return <p>There are no books.</p>;
}

return(
    <ul>
        {data.books.map((book)=>{
            return <li key={book.id}>{book.title} - {book.author}<UpdateBookForm book={book}/><DeletionConfirmation bookId={book.id}/></li>
        })}
    </ul>
)

}

export default Books;