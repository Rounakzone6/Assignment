
const BookCard = ({ title, author, category, copies }) => {
  return (
    <div className="border p-4 rounded shadow border-gray-300">
      <p>{title}</p>
      <p>{author}</p>
      <p>{category}</p>
      <p>{copies}</p>
    </div>
  );
};

export default BookCard;
