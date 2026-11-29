import { Dispatch, SetStateAction } from "react";

export type Book = {
  id: string;
  title: string;
  author: string;
};

export type ActiveAction={
  type:'update'|'delete';
  bookId:string;
}|null;

export type AddBookVariables = {
  title: string;
  author: string;
};

export type GetBooksData = {
  books: Book[];
};

export type DeleteConfirmationProps = {
  bookId: string;
  activeAction:ActiveAction| null;
  setActiveAction:Dispatch<SetStateAction<ActiveAction|null>>;

};


export type DeleteBookData = {
  deleteBook: Book;
};

export type DeleteBookVariables = {
  id: string;
};

export type UpdateBookFormProps = {
  book: Book;
  activeAction:ActiveAction|null;
  setActiveAction:Dispatch<SetStateAction<ActiveAction|null>>;
};

export type UpdateBookData = {
  updateBook: {
    title: string;
    author: string;
  };
};

export type UpdateBookVariables = {
  id:string;
  title: string;
  author: string;
};