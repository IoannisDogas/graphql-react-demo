// 1. Utility functions to read/write JSON file
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const loadBooks = () => {
  const data = fs.readFileSync(path.join(__dirname, "books.json"), "utf8");

  return JSON.parse(data);
};

const saveBooks = (books) => {
  fs.writeFileSync(
    path.join(__dirname, "books.json"),
    JSON.stringify(books, null, 2),
  );
};

// 2. GraphQL resolvers
export const resolvers = {
  Query: {
    books: () => loadBooks(),
  },

  Mutation: {
    addBook: ({ title, author }) => {
      const books = loadBooks();

      const newBook = {
        id: String(books.length + 1),
        title,
        author,
      };

      books.push(newBook);
      saveBooks(books);

      return newBook;
    },

    deleteBook: ({ id }) => {
      let books = loadBooks();

      const index = books.findIndex((book) => book.id === id);

      if (index === -1) return null;

      const deletedBook = books[index];

      books.splice(index, 1);
      saveBooks(books);

      return deletedBook;
    },

    updateBook: ({ id, title, author }) => {
      const books = loadBooks();

      const index = books.findIndex((book) => book.id === id);

      if (index === -1) return null;

      const updatedBook = books[index];

      if (title !== undefined) {
        updatedBook.title = title;
      }

      if (author !== undefined) {
        updatedBook.author = author;
      }

      saveBooks(books);

      return updatedBook;
    },
  },
};
