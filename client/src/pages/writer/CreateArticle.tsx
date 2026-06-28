import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createArticle } from "../../services/article.service";
import { checkGrammar } from "../../services/ai.service";
import TopBar from "../../components/TopBar";

interface CreateArticleData {
  title: string;
  content: string;
}

function CreateArticle() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateArticleData>();

  const [grammarLoading, setGrammarLoading] = useState(false);
  const [correctedContent, setCorrectedContent] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const onSubmit = async (data: CreateArticleData) => {
    try {
      await createArticle(data);

      toast.success("Article created successfully!");

      reset();
      setCorrectedContent("");
      setSuggestions([]);
    } catch (error) {
      console.error(error);

      toast.error("Failed to create article.");
    }
  };

const handleGrammarCheck = async () => {
  const content = watch("content");

  if (!content.trim()) {
    toast.error("Please write some content first.");
    return;
  }

  try {
    setGrammarLoading(true);

    const response = await checkGrammar(content);

    // Parse the JSON string returned by the backend
    const result = JSON.parse(response.data);

    setCorrectedContent(result.correctedContent);
    setSuggestions(result.suggestions);

    toast.success("Grammar checked successfully!");
  } catch (error) {
    console.error(error);
    toast.error("Grammar check failed.");
  } finally {
    setGrammarLoading(false);
  }
};

  const applyCorrections = () => {
    setValue("content", correctedContent);

    toast.success("Corrections applied!");

    setCorrectedContent("");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />
      {/* Header */}
      <div className="text-black py-10 px-6 shadow">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold">
            Create New Article
          </h1>

          <p className="mt-3 text-lg">
            Share your knowledge with readers around the world.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 border-3">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
          >
            {/* Title */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Article Title
              </label>

              <input
                type="text"
                placeholder="Enter your article title..."
                {...register("title", {
                  required: "Title is required",
                })}
                className="w-full border-2 rounded-xl px-4 py-3 outline-none"
              />

              {errors.title && (
                <p className="text-red-500 mt-2 text-sm">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Content */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-lg font-semibold">
                  Article Content
                </label>

                <button
                  type="button"
                  onClick={handleGrammarCheck}
                  disabled={grammarLoading}
                  className="px-3 m-2 key transition disabled:opacity-50"
                >
                  {grammarLoading
                    ? "Checking..."
                    : "AI Grammar Check"}
                </button>
              </div>

              <textarea
                rows={16}
                placeholder="Write your article here..."
                {...register("content", {
                  required: "Content is required",
                })}
                className="w-full border-2 rounded-xl px-4 py-3 outline-none"
              />

              {errors.content && (
                <p className="text-red-500 mt-2 text-sm">
                  {errors.content.message}
                </p>
              )}
            </div>

            {/* AI Result */}
            {correctedContent && (
              <div className="rounded-xl border-3 bg-gray-50 p-5">
                <h2 className="text-xl font-bold mb-4">
                 AI Corrected Version
                </h2>

                <textarea
                  value={correctedContent}
                  readOnly
                  rows={16}
                  className="w-full border rounded-lg p-4 bg-white focus:outline-none"
                />

                {suggestions.length > 0 && (
                  <>
                    <h3 className="font-semibold mt-6 mb-2">
                      Suggestions
                    </h3>

                    <ul className="list-disc pl-6 space-y-2">
                      {suggestions.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}

                <button
                  type="button"
                  onClick={applyCorrections}
                  className="mt-6 px-6 py-3 bg-black text-white rounded-lg"
                >
                  Apply Corrections
                </button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full key h-12"
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Article"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateArticle;