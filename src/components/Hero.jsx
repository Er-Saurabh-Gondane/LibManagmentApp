import { Link } from "react-router-dom";

const categories = [
  "Fiction",
  "Non-Fiction",
  "Sci-Fi",
  "Fantasy",
  "Mystery",
  "Biography",
];

const Hero = () => {
  return (
    <section className="bg-linear-to-r from-blue-900 to-blue-600 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Welcome Message */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to Library Manager 📚
        </h1>

        <p className="text-lg text-blue-100 mb-8">
          Discover, organize and manage your favourite books easily.
        </p>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category, index) => (
            <span
              key={index}
              className="bg-white text-blue-800 px-4 py-2 rounded-full font-medium hover:bg-blue-200 transition cursor-pointer"
            >
              {category}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="space-x-4">
          <Link
            to="/browse"
            className="bg-white text-blue-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Browse Books
          </Link>

          <Link
            to="/add"
            className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition"
          >
            Add Book
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Hero;
