import { useEffect, useState } from "react";
import { getBookmarks } from "../services/article.service";
import { Link } from "react-router-dom";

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

function MyBookmark() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmark = async () => {
    try {
      setLoading(true);

      const result = await getBookmarks();
      setArticles(result.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmark();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading bookmarks...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              My Bookmarks
            </h1>

            <p className="text-gray-500 mt-2">
              Your saved articles
            </p>
          </div>

          <Link
            to="/"
            className="bg-black text-white px-5 py-3 rounded-lg transition"
          >
            Back Home
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-12 text-center">
            <div className="text-6xl mb-4">📚</div>

            <h2 className="text-2xl font-semibold mb-2">
              No Bookmarks Yet
            </h2>

            <p className="text-gray-500">
              Save articles to read them later.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div
                key={article._id}
                className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 overflow-hidden border-3"
              >
                {/* Cover */}
                <div className="h-8 bg-black"></div>

                <div className="p-6">

                  <h2 className="text-xl font-bold mb-4 line-clamp-2">
                    {article.title}
                  </h2>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold">
                      {article.author.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <p className="font-medium">
                        {article.author.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {new Date(
                          article.createdAt
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 line-clamp-3 mb-6">
                    {article.content}
                  </p>

                  <Link
                    to={`/articles/${article._id}`}
                    className="inline-block bg-black text-white px-5 py-2 rounded-lg transition"
                  >
                    Read More 
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBookmark;