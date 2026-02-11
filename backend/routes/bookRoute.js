import express from "express";
import {
  addNewBook,
  bookDetails,
  bookList,
  deleteBook,
  updateBook,
} from "../controller/bookController.js";

const bookRoute = express.Router();

bookRoute.get("/", bookList);
bookRoute.get("/:id", bookDetails);
bookRoute.post("/", addNewBook);
bookRoute.put("/:id", updateBook);
bookRoute.delete("/:id", deleteBook);

export default bookRoute;
