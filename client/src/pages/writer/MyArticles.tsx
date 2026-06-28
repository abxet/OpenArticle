import { useEffect, useState } from "react";
import {
  deleteArticle2,
  getMyArticles,
  submitArticle,
} from "../../services/article.service";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import TopBar from "../../components/TopBar";

interface Article {
  _id: string;
  title: string;
  status: string;
  createdAt: string;
  review?: string;
}

function MyArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const result = await getMyArticles();
      setArticles(result.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load articles.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (articleId: string) => {
    navigate(`/writer/edit/${articleId}`);
  };

  const handleDelete = async (articleId: string) => {
    const confirmed = window.confirm(
      "Delete this article?"
    );

    if (!confirmed) return;

    try {
      await deleteArticle2(articleId);

      toast.success("Article deleted!");

      loadArticles();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete article.");
    }
  };

  const handleSubmit = async (
    articleId: string
  ) => {
    try {
      await submitArticle(articleId);

      toast.success(
        "Article submitted for review!"
      );

      loadArticles();
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to submit article."
      );
    }
  };

  const statusStyles = {
    draft: "bg-blue-100 text-blue-700",
    pending:
      "bg-yellow-100 text-yellow-700",
    approved:
      "bg-green-100 text-green-700",
    rejected:
      "bg-red-100 text-red-700",
  };

  const statusLabel = {
    draft: "Draft",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading your articles...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />

      {/* Header */}

      <div className="">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-4xl font-bold">
            My Articles
          </h1>

          <p className="mt-2">
            Manage your drafts and track
            article reviews.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {articles.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">

            <div className="text-6xl mb-5">
              📄
            </div>

            <h2 className="text-3xl font-bold">
              No Articles Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Start writing your first
              article.
            </p>

          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {articles.map((article) => {
              const canEdit =
                article.status ===
                  "draft" ||
                article.status ===
                  "rejected";

              return (
                <div
                  key={article._id}
                  className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden border-3"
                >
                  {/* Banner */}

                  <div className="h-8 bg-black "></div>

                  <div className="p-6">

                    <h2 className="text-2xl font-bold mb-5">
                      {article.title}
                    </h2>

                    {/* Status */}

                    <div className="flex justify-between items-center mb-5">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          statusStyles[
                            article.status as keyof typeof statusStyles
                          ]
                        }`}
                      >
                        {
                          statusLabel[
                            article.status as keyof typeof statusLabel
                          ]
                        }
                      </span>

                      <span className="text-sm text-gray-500">
                        {new Date(
                          article.createdAt
                        ).toLocaleDateString()}
                      </span>

                    </div>

                    {/* Review */}

                    {article.status ===
                      "rejected" &&
                      article.review && (
                        <div className="mb-6 rounded-xl border-2 bg-gray-200 p-4">

                          <h3 className="font-semibold flex items-center gap-2">
                             Editor Feedback
                          </h3>

                          <p className="mt-3 text-gray-700 whitespace-pre-wrap">
                            {article.review}
                          </p>

                        </div>
                      )}

                    {/* Buttons */}

                    {canEdit ? (
                      <div className="grid grid-cols-2 gap-3">

                        <button
                          onClick={() =>
                            handleEdit(
                              article._id
                            )
                          }
                          className="key"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              article._id
                            )
                          }
                          className="key"
                        >
                          Delete
                        </button>

                        <button
                          onClick={() =>
                            handleSubmit(
                              article._id
                            )
                          }
                          className="col-span-2 key"
                        >
                        Submit for Review
                        </button>

                      </div>
                    ) : (
                      <div className="text-center text-gray-500 border rounded-lg py-3 bg-gray-50">
                        {article.status ===
                        "pending"
                          ? "Awaiting editor review."
                          : "This article has been published."}
                      </div>
                    )}

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyArticles;