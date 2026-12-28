import "./App.css";
import { BooksProvider } from "./context/BooksContext";
import Books from "./components/Books/Books";
import AddBookForm from "./components/AddBookForm/AddBookForm";

const App = () => {
  return (
    <BooksProvider>
      <div className="app-container">
        <h1 className="heading">📚 My Book List</h1>

        <AddBookForm />

        <Books />
      </div>
    </BooksProvider>
  );
};

export default App;
