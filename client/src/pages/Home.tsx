import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApprovedArticles } from "../services/article.service";
import { Logout } from "../components/buttons/logout";

interface Author {
  _id: string;
  name: string;
  avatar: string;
}

interface Article {
  _id: string;
  title: string;
  content: string;
  status: string;
  createdAt: string;
  author: Author;
}

function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);

      const response = await getApprovedArticles();
      setArticles(response.data);
    } catch (error) {
      console.error("Failed to load articles:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `http://localhost:5000/api/article/search?q=${query}`
      );

      const data = await res.json();

      setArticles(data.data);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    fetchArticles();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600 text-lg">
            Loading amazing articles...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <nav className="bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-16 px-6 flex justify-between items-center">

          <Link
            to="/"
            className="text-3xl font-bold"
          >
            OpenArticle
          </Link>

          <div className="flex items-center gap-6">

            {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-mist-500 flex items-center justify-center font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <p className="font-semibold">
              {user.name}
            </p>

            <p className="text-sm text-gray-700 capitalize">
              {user.role}
            </p>
          </div>

            <Link
              to="/bookmarks"
              className="font-medium "
            >
              Bookmarks
            </Link>

            <Logout />

          </div>

        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Hero */}

        <div className="bg-black rounded-3xl text-white p-10 mb-10">

          <h1 className="text-5xl font-bold mb-4">
            Discover Amazing Articles
          </h1>

          <p className="text-lg text-indigo-100 max-w-2xl">
            Read articles written by talented writers,
            reviewed by editors, and loved by readers around
            the world.
          </p>

        </div>



        {/* Search */}

        <div className="bg-white rounded-xl shadow p-5 mb-10 border-3">

          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">

              <span className="absolute left-4 top-3.5 ">
                
              </span>

              <input
                type="text"
                placeholder="Search articles..."
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
                className="w-full border rounded-lg py-3 pl-12 pr-4 border-3 outline-none"
              />

            </div>

            <button
              onClick={handleSearch}
              className="key px-6 rounded-lg"
            >
              Search
            </button>

            <button
              onClick={clearSearch}
              className="bg-gray-200 key px-6 rounded-lg"
            >
              Clear
            </button>

          </div>

        </div>

        {/* Title */}

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">
            Latest Articles
          </h2>

          <span className="text-gray-500">
            {articles.length} Articles
          </span>

        </div>

        {/* Cards */}

        {articles.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-20 text-center">

            <div className="text-7xl mb-5">
              {/* book icon */}
            </div>

            <h2 className="text-3xl font-bold">
              No Articles Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try another search.
            </p>

          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {articles.map((article) => (
              <div
                key={article._id}
                className="bg-white rounded-2xl shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border-3"
              >

                <div className="h-8 bg-black"></div>

                <div className="p-6">

                  <h2 className="text-2xl font-bold mb-3 line-clamp-2">
                    {article.title}
                  </h2>

                  <div className="flex items-center gap-3 mb-4">

                    <div className="w-11 h-11 rounded-full bg-gray-700 text-white flex justify-center items-center font-bold">
                      {article.author.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>

                      <p className="font-semibold">
                        {article.author.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {new Date(
                          article.createdAt
                        ).toLocaleDateString()}
                      </p>

                    </div>

                  </div>

                  <p className="text-sm font-medium mb-3">
                    {/* clock icon */}
                    {" "}
                    {Math.ceil(
                      article.content.split(" ").length / 200
                    )}{" "}
                    min read
                  </p>

                  <p className="text-gray-600 line-clamp-3 mb-6">
                    {article.content}
                  </p>

                  <Link
                    to={`/articles/${article._id}`}
                    className="inline-block bg-black text-white px-5 py-3 rounded-lg transition"
                  >
                    Read More →
                  </Link>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Footer */}

      <footer className="bg-black text-gray-300 mt-16">

        <div className="max-w-7xl mx-auto py-10 px-6 text-center">

          <h2 className="text-3xl font-bold text-white">
            OpenArticle
          </h2>

          <p className="mt-3">
            Share Knowledge. Inspire Others.
          </p>

          <p className="mt-6 text-sm text-gray-500">
            © 2026 OpenArticle. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;