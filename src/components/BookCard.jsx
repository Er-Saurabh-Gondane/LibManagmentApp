import { Link } from "react-router-dom";

function BookCard({ bookDetail }) {
  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden transition transform hover:-translate-y-2 hover:shadow-2xl duration-300">

      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src={bookDetail.coverImage}
          alt={bookDetail.title}
          className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
          <Link
            to={`/book/${bookDetail.id}`}
            className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            View Details
          </Link>
        </div>

        {/* Rating Badge */}
        {bookDetail.rating && (
          <span className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded text-sm font-semibold">
            ⭐ {bookDetail.rating}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h2 className="text-lg font-bold line-clamp-1">
          {bookDetail.title}
        </h2>

        <p className="text-gray-600 text-sm">
          by {bookDetail.author}
        </p>

        {bookDetail.category && (
          <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {bookDetail.category}
          </span>
        )}
      </div>
    </div>
  );
}

export default BookCard;
