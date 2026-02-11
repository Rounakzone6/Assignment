import React from "react";
import { useEffect } from "react";
import { backendUrl } from "../../pages/AddMember";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import BookCard from "./BookCard";

const Books = ({ token }) => {
  const [bookList, setBookList] = useState([]);
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios(`${backendUrl}/book`);
        if (response.data.success) {
            console.log({response})
          setBookList(response.data.books);
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchBooks();
    console.log(bookList);
  }, [token, backendUrl, setBookList]);

  return (
    <div>
      {bookList.map((book) => {
        <BookCard
          key={book._id}
          title={book.title}
          author={book.author}
          category={book.category}
          copies={book.copies}
        />;
      })}
    </div>
  );
};

export default Books;
