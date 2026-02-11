import axios from "axios";
import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { backendUrl } from "./AddMember";

const AddBook = () => {
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    copies: "",
  });
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(`${backendUrl}/book/add`, {
        title: book.title,
        author: book.author,
        category: book.category,
        copies: book.copies,
      });
      if (response.data.success) {
        toast.success(response.data.message);
        setBook({
          title: "",
          author: "",
          category: "",
          copies: "",
        });
      } else {
        toast.message(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <form
        className="border p-4 rounded-2xl flex flex-col gap-4 max-w-80 mx-auto"
        onSubmit={onSubmitHandler}
      >
        <input
          type="text"
          name="title"
          value={book.title}
          placeholder="Book Title"
          onChange={onChangeHandler}
          className="px-3 py-2 outline-none rounded border border-gray-400"
        />
        <input
          type="text"
          name="author"
          value={book.author}
          placeholder="Author Name"
          onChange={onChangeHandler}
          className="px-3 py-2 outline-none rounded border border-gray-400"
          />
        <input
          type="text"
          name="category"
          value={book.category}
          placeholder="Book Category"
          onChange={onChangeHandler}
          className="px-3 py-2 outline-none rounded border border-gray-400"
          />
        <input
          type="number"
          name="copies"
          value={book.copies}
          placeholder="Number of Books"
          onChange={onChangeHandler}
          className="px-3 py-2 outline-none rounded border border-gray-400"
        />
        <button className="px-3 py-2 rounded bg-black text-white font-medium">
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddBook;
