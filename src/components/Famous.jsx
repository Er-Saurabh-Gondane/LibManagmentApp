import { Books } from "../utils/mockData";
import BookCard from "./BookCard";

function Famous() {
  return (
    <div className="max-w-6xl mx-auto mt-20 px-4 py-10">
      <h1 className="text-3xl font-bold mb-20 text-center">
        Popular Books 📚
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Books.map((book) => (
          <BookCard key={book.id} bookDetail={book} />
        ))}
      </div>
    </div>
  );
}

export default Famous;
