import { useEffect, useState } from "react";
import {
  getAllArticles,
  deleteArticle,
} from "../../services/admin.service";

function Articles() {
  const [articles, setArticles] =
    useState<any[]>([]);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles =
    async () => {
      const result =
        await getAllArticles();


      setArticles(result.data);
    };


  const handleDelete =
    async (
      articleId: string
    ) => {


      const confirmed =
        window.confirm(
          "Delete article?"
        );

      if (!confirmed) return;

      await deleteArticle(
        articleId
      );

      loadArticles();
    };


return (
  <div className="min-h-screen bg-emerald-300">
    {/* Header */}
    <div className="bg-emerald-300 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">
          Article Management
        </h1>

        <p className="mt-2">
          View and manage all published articles.
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 py-8">

      <div className="bg-emerald-300 rounded-xl shadow overflow-hidden  border-3">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className=" border-b bg-black text-emerald-200">
              <tr>
                <th className="text-left p-4">
                  Title
                </th>

                <th className="text-left p-4">
                  Author
                </th>

                <th className="text-left p-4">
                  Status
                </th>

                <th className="text-left p-4">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {articles.map((article) => (
                <tr
                  key={article._id}
                  className="border-b hover:bg-emerald-400"
                >
                  {/* Title */}
                  <td className="p-4">
                    <div className="font-semibold">
                      {article.title || "Unknown"}
                    </div>
                  </td>

                  {/* Author */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold">
                        {(
                          article.author?.name || "U"
                        )
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {article.author?.name ||
                          "Unknown"}
                      </span>

                    </div>
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium`}
                    >
                      {article.status || "Unknown"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <button
                      onClick={() =>
                        handleDelete(article._id)
                      }
                      className="bg-emerald-600 hover:bg-black text-white px-4 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);
}

export default Articles;
