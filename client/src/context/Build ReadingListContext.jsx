import { createContext, useReducer, useEffect } from "react";

export const ReadingListContext = createContext();

const initialState = JSON.parse(localStorage.getItem("readingList") || "[]");

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      if (state.some((book) => book.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];

    case "REMOVE_BOOK":
      return state.filter((book) => book.id !== action.payload);

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, initialState);

  useEffect(() => {
    localStorage.setItem("readingList", JSON.stringify(readingList));
  }, [readingList]);

  const addBook = (book) => {
    dispatch({ type: "ADD_BOOK", payload: book });
  };

  const removeBook = (id) => {
    dispatch({ type: "REMOVE_BOOK", payload: id });
  };

  const clearList = () => {
    dispatch({ type: "CLEAR_LIST" });
  };

  return (
    <ReadingListContext.Provider
      value={{ readingList, addBook, removeBook, clearList }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}
