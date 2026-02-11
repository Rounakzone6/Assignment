import bookModel from "../models/bookModel.js";

const bookList = async (req, res) => {
  try {
    const books = await bookModel.find();
    if (!books)
      return res.json({ success: false, message: "Library is empty." });

    res.json({ success: true, books });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const bookDetails = async (req, res) => {
  try {
    const bookId = req.params.id;
    const book = await bookModel.findById({ _id: bookId });
    if (!book)
      return res.json({ success: false, message: "Library is empty." });

    res.json({ success: true, book });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const addNewBook = async (req, res) => {
  try {
    const { title, author, category, copies } = req.body;
    const book = await bookModel.findOne({ title });
    if (book)
      return res.json({ success: false, message: "Book already exists." });

    const newBook = await bookModel({ title, author, category, copies });
    await newBook.save();
    res.json({ success: true, message: "Book added successfully." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const { title, author, category, copies } = req.body;
    const book = await bookModel.findById({ _id: bookId });
    if (!book)
      return res.json({ success: false, message: "Book is not available." });

    const updatedBook = await bookModel.findByIdAndUpdate(
      { _id: bookId },
      { title, author, category, copies },
      { new: true },
    );

    res.json({ success: true, message: "Book details updated." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const book = await bookModel.findById({ _id: bookId });
    if (!book)
      return res.json({ success: false, message: "Book is not available." });

    const deletedBook = await bookModel.findByIdAndDelete({ _id: bookId });
    res.json({ success: true, message: "Book deleted successfully." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { bookList, bookDetails, addNewBook, updateBook, deleteBook };
