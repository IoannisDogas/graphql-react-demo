
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";

import type { GetBooksData } from "../types/Books";
import { graphqlRequest } from "../api/graphqlRequest";

const GET_BOOKS = `
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

type BooksContextType = {
  books: GetBooksData["books"];
  loading: boolean;
  error: string | null;
  fetchBooks: () => Promise<void>;
};

const BooksContext = createContext<BooksContextType | undefined>(
  undefined
);

type BooksProviderProps = {
  children: ReactNode;
};

export const BooksProvider = ({ children }: BooksProviderProps) => {
  const [books, setBooks] = useState<GetBooksData["books"]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await graphqlRequest<GetBooksData>(GET_BOOKS);

      setBooks(data.books);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return (
    <BooksContext.Provider
      value={{ books, loading, error, fetchBooks }}
    >
      {children}
    </BooksContext.Provider>
  );
};

export const useBooks = () => {
  const context = useContext(BooksContext);

  if (context === undefined) {
    throw new Error("useBooks must be used within a BooksProvider");
  }

  return context;
};
