import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Utility functions to read/write JSON file
const loadBooks = () => {
  const data = fs.readFileSync(path.join(__dirname, "books.json"), "utf8");
  return JSON.parse(data);
};

const saveBooks = (books) => {
  fs.writeFileSync(
    path.join(__dirname, "books.json"),
    JSON.stringify(books, null, 2)
  );
};

// 2. Resolvers

// Resolvers = functions that actually return data for each field in the schema.

// Here: when a query asks for books, return the books array.

export const resolvers = {
  Query: {
    books: () => loadBooks(),
  },
  Mutation: {
    addBook: (_, args) => {
      const books = loadBooks();
      const newBook = { id: String(books.length + 1), ...args };
      books.push(newBook);
      saveBooks(books);
      return newBook;
    },
    // modify the same array
    deleteBook: (_, { id }) => {
      let books = loadBooks();
      const index = books.findIndex((b) => b.id === id);
      if (index === -1) return null; // not found

      const deletedBook = books[index];
      books.splice(index, 1); // remove it
      saveBooks(books);
      return deletedBook; // return the removed book
    },
    // create new array with filter
    // deleteBook: (_, { id }) => {
    //   let books = loadBooks();
    //   const deletedBook = books.find((b) => b.id === id); // find the one to return
    //   if (!deletedBook) return null;

    //   books = books.filter((b) => b.id !== id); // keep all except this one
    //   saveBooks(books);
    //   return deletedBook;
    // },
    updateBook: (_, { id, title, author }) => {
      const books = loadBooks();
      const index = books.findIndex((b) => b.id === id);

      if (index === -1) return null;

      // We update only the fields provided
      if (title !== undefined) books[index].title = title;
      if (author !== undefined) books[index].author = author;

      saveBooks(books);
      return books[index];
    },
  },
};
