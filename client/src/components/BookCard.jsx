import { Link } from "react-router-dom";
import { useContext } from "react";
import { ReadingListContext } from "../context/ReadingListContext";

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useContext(ReadingListContext);

  const isAdded = readingList.some((item) => item.id === book.id);

  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>ISBN: {book.isbn}</p>

      <Link to={`/books/${book.id}`}>View Details</Link>

      <button onClick={() => (isAdded ? removeBook(book.id) : addBook(book))}>
        {isAdded ? "Remove from Reading List" : "Add to Reading List"}
      </button>
    </div>
  );
}

export default BookCard;
