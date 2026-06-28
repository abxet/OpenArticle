import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  approveArticle,
  rejectArticle,
  getArticleById,
} from "../../services/article.service";
import TopBar from "../../components/TopBar";

interface Article {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  author: {
    name: string;
  };
}

function ArticleReview() {
  const { articleId } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [review, setReview] =
    useState("");

  const [article, setArticle] =
    useState<Article | null>(null);

  useEffect(() => {
    loadArticle();
  }, []);

  const loadArticle = async () => {
    try {
      const result =
        await getArticleById(
          articleId!
        );

      setArticle(result.data);
    } catch {
      toast.error(
        "Failed to load article."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApprove =
    async () => {
      try {
        await approveArticle(
          articleId!
        );

        toast.success(
          "Article approved."
        );

        navigate(
          "/editor/pending"
        );
      } catch {
        toast.error(
          "Approval failed."
        );
      }
    };

  const handleReject =
    async () => {
      if (!review.trim()) {
        toast.error(
          "Please provide feedback."
        );

        return;
      }

      try {
        await rejectArticle(
          articleId!,
          review
        );

        toast.success(
          "Article rejected."
        );

        navigate(
          "/editor/pending"
        );
      } catch {
        toast.error(
          "Failed to reject article."
        );
      }
    };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!article) {
    return (
      <div>
        Article not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />

      {/* Header */}

      <div className="">

        <div className="max-w-5xl mx-auto py-10 px-6">

          <h1 className="text-4xl font-bold">
            Review Article
          </h1>

        </div>

      </div>

      <div className="max-w-5xl mx-auto py-8 px-6">

        <div className="bg-white rounded-xl shadow p-8 border-3">

          <h1 className="text-3xl font-bold">
            {article.title}
          </h1>

          <p className="text-gray-500 mt-2">
            By {article.author.name}
          </p>

          <p className="text-gray-400 text-sm mb-8">
            {new Date(
              article.createdAt
            ).toLocaleDateString()}
          </p>

          <div className="prose max-w-none whitespace-pre-wrap">
            {article.content}
          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-8 border-3">

          <h2 className="text-2xl font-semibold mb-4">
            Editor Feedback
          </h2>

          <textarea
            rows={8}
            value={review}
            onChange={(e) =>
              setReview(
                e.target.value
              )
            }
            placeholder="Write feedback for the writer..."
            className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
          />

          <div className="flex gap-4 mt-6">

            <button
              onClick={
                handleApprove
              }
              className="flex-1 key py-3 rounded-lg"
            >
              Approve
            </button>

            <button
              onClick={
                handleReject
              }
              className="flex-1 key py-3 rounded-lg"
            >
              Reject
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ArticleReview;