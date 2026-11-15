
export type Book = {
  id: string;
  title: string;
  author: string;
};


export type AddBookVariables = {
  title: string;
  author: string;
};

export type GetBooksData = {
  books: Book[];
};

export type DeleteConfirmationProps = {
  bookId: string;
};


export type DeleteBookData = {
  deleteBook: Book;
};

export type DeleteBookVariables = {
  id: string;
};

export type UpdateBookFormProps = {
  book: Book;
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