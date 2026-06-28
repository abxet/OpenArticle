import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createComment, dislikeArticle, getArticleById, getComments, getFeedbackStats, getSummary, likeArticle, toggleBookmark } from "../services/article.service";
import { ThumbsDown, ThumbsUp } from 'lucide-react';

interface Article {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  status: string;
  author: {
    _id: string;
    name: string;
    avatar: string;
  };
}

function ArticleDetails() {
  const { articleId } = useParams();

  const [article, setArticle] =
    useState<Article | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [stats, setStats] = useState({
    likes: 0,
    dislikes: 0,
  });

  const [comments, setComments] =
    useState([]);

  const [content, setContent] =
    useState("");


  const [summary, setSummary] =
    useState("");


  const handleSummary = async () => {
    const result =
      await getSummary(
        articleId!
      );

    setSummary(result.data);
  };

  const handleLike = async () => {
    await likeArticle(articleId!);

    loadFeedbackStats();
  };

  const handleDislike = async () => {
    await dislikeArticle(articleId!);

    loadFeedbackStats();
  };

  const handleComment = async () => {
    if (!content.trim()) return;

    await createComment(
      articleId!,
      content
    );

    setContent("");

    loadComments();
  };

  useEffect(() => {
    if (articleId) {
      fetchArticle();
      loadFeedbackStats();
      loadComments();
    }
  }, [articleId]);

  const fetchArticle = async () => {
    try {
      const response = await getArticleById(articleId!);
      setArticle(response.data);
      console.log(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };


  const loadComments = async () => {
    const response =
      await getComments(articleId!);

    setComments(response.data);
  };

  const loadFeedbackStats = async () => {
    const response =
      await getFeedbackStats(articleId!);

    setStats(response.data);
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!article) {
    return <h2>Article not found</h2>;
  }

return (
  <div className="min-h-screen bg-gray-100 py-10 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border-3">

      {/* Header */}
      <div className="bg-black p-10 text-white">
        <h1 className="text-4xl font-bold mb-4">
          {article.title}
        </h1>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-medium">
              By {article.author?.name || "Unknown"}
            </p>

            <p className="text-sm opacity-80">
              {new Date(article.createdAt).toLocaleDateString()}
            </p>
          </div>

          <button
            onClick={async () => {
              await toggleBookmark(articleId!);
            }}
            className="bg-white text-black px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            {/* bookmark icon */}
             Bookmark
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">

        <article className="prose prose-lg max-w-none text-gray-700 leading-8 whitespace-pre-wrap">
          {article.content}
        </article>

        {/* AI Summary */}

        <div className="mt-10">
          <button
            onClick={handleSummary}
            className="bg-black text-white px-5 py-3 rounded-lg transition"
          >
            {/* ai icon  */}
            Generate AI Summary
          </button>

          {summary && (
            <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg p-6">
              <h2 className="text-xl font-bold text-indigo-700 mb-4">
                AI Summary
              </h2>

              <ul className="list-disc pl-6 space-y-2">
                {summary
                  .split("*")
                  .filter(Boolean)
                  .map((item, index) => (
                    <li key={index}>
                      {item.trim()}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>

        {/* Feedback */}

        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <button
            onClick={handleLike}
            className=" text-black px-5 py-3 rounded-lg transition flex"
          >
            { stats.likes }<ThumbsUp className="mx-1" size={22} /> 
          </button>

          <button
            onClick={handleDislike}
            className=" text-black px-5 py-3 rounded-lg transition flex"
          >
          {stats.dislikes}<ThumbsDown className="mx-1" size={22} />
          </button>

        </div>

        {/* Comments */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">
            Comments
          </h2>

          {comments.length === 0 ? (
            <div className="text-gray-500">
              No comments yet.
            </div>
          ) : (
            <div className="space-y-5">
              {comments.map((comment: any) => (
                <div
                  key={comment._id}
                  className="bg-gray-50 border rounded-xl p-5"
                >
                  <div className="flex items-center gap-3 mb-2">

                    <div className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center font-bold">
                      {(comment.user?.name || "U")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <strong>
                      {comment.user?.name || "Unknown"}
                    </strong>

                  </div>

                  <p className="text-gray-700">
                    {comment.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Comment Form */}

        <div className="mt-10">

          <textarea
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            rows={4}
            placeholder="Write a comment..."
            className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />

          <button
            onClick={handleComment}
            className="mt-4 bg-black text-white px-6 py-3 rounded-lg transition"
          >
            Post Comment
          </button>

        </div>

      </div>

    </div>
  </div>
);
}

export default ArticleDetails;
