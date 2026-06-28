import { useEffect, useState } from "react";
import {
  
  getPendingArticles,
  
} from "../../services/article.service";
import { Link } from "react-router-dom";
import TopBar from "../../components/TopBar";

function PendingArticles() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);

      const result = await getPendingArticles();
      setArticles(result.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading pending articles...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />

      {/* Header */}
      <div className=" py-8 px-6 ">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">
            Pending Articles
          </h1>

          <p className=" mt-2">
            Review and moderate submitted articles.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {articles.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-12 text-center border-3">
            <div className="text-6xl mb-4">
              {/* pending article icon */}
            </div>

            <h2 className="text-2xl font-bold">
              No Pending Articles
            </h2>

            <p className="text-gray-500 mt-2">
              All submitted articles have been reviewed.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {articles.map((article: any) => (
              <div
                key={article._id}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden border-3"
              >
                {/* Cover */}
                <div className="h-8 bg-black"></div>

                <div className="p-6">

                  <h2 className="text-2xl font-bold mb-3">
                    {article.title}
                  </h2>

                  <div className="flex items-center gap-3 mb-5">

                    <div className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center font-bold">
                      {(article.author?.name || "U")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <p className="font-medium">
                        {article.author?.name}
                      </p>

                      <p className="text-gray-500 text-sm">
                        Pending Review
                      </p>
                    </div>

                  </div>

                  <p className="text-gray-600 line-clamp-4 mb-6">
                    {article.content}
                  </p>

                  <div className="flex gap-3">

                    <Link
                      to={`/editor/articles/${article._id}`}
                      className="bg-black text-white px-4 py-2 rounded-lg"
                    >
                      Review Article
                    </Link>

                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default PendingArticles;