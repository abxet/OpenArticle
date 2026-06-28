import { useEffect, useState } from "react";
import {
  useForm,
} from "react-hook-form";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import toast from "react-hot-toast";

import {
  getArticleById,
  updateArticle,
} from "../../services/article.service";

interface FormData {
  title: string;
  content: string;
}

function EditArticle() {
  const { articleId } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<FormData>();

  useEffect(() => {
    loadArticle();
  }, []);

  const loadArticle =
    async () => {
      try {
        const result =
          await getArticleById(
            articleId!
          );

        reset({
          title:
            result.data.title,
          content:
            result.data.content,
        });
      } catch (error) {
        toast.error(
          "Failed to load article."
        );
      } finally {
        setLoading(false);
      }
    };

  const onSubmit =
    async (
      data: FormData
    ) => {
      try {
        await updateArticle(
          articleId!,
          data
        );

        toast.success(
          "Article updated successfully!"
        );

        navigate(
          "/writer/articles"
        );
      } catch (error) {
        toast.error(
          "Update failed."
        );
      }
    };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4">
            Loading article...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}

      <div className="py-10">

        <div className="max-w-5xl mx-auto px-6">

          <h1 className="text-4xl font-bold">
            Edit Article
          </h1>

          <p className=" mt-2">
            Update your article before
            submitting it.
          </p>

        </div>

      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">

        <div className="bg-white rounded-2xl shadow-xl p-8 border-3">

          <form
            onSubmit={handleSubmit(
              onSubmit
            )}
            className="space-y-8"
          >

            <div>

              <label className="block font-semibold mb-2">
                Title
              </label>

              <input
                {...register(
                  "title",
                  {
                    required:
                      "Title is required",
                  }
                )}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {errors.title && (
                <p className="text-red-500 mt-2">
                  {
                    errors.title
                      .message
                  }
                </p>
              )}

            </div>

            <div>

              <label className="block font-semibold mb-2">
                Content
              </label>

              <textarea
                rows={16}
                {...register(
                  "content",
                  {
                    required:
                      "Content is required",
                  }
                )}
                className="w-full border rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {errors.content && (
                <p className="text-red-500 mt-2">
                  {
                    errors
                      .content
                      .message
                  }
                </p>
              )}

            </div>

            <div className="flex gap-4">

              <button
                type="submit"
                disabled={
                  isSubmitting
                }
                className="flex-1 bg-black text-white py-3 rounded-xl"
              >
                {isSubmitting
                  ? "Saving..."
                  : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/writer/articles"
                  )
                }
                className="flex-1 border-3 py-3 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditArticle;