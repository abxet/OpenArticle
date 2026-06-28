import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { Article } from "../article/article.model";
import { askAI } from "./ai.helper";

// GENRATE TITLE
const generateTitle = async (
  content: string
) => {

  const prompt = `
Generate one engaging article title.

Return only the title.

Article:
${content}
`;

  const result = await askAI(prompt);

  return result?.replace(/^"|"$/g, "");
};

const generateSummary = async (
  articleId: string
) => {
  const article =
    await Article.findById(articleId);

  if (!article) {
    throw new AppError(
      StatusCode.NOT_FOUND,
      "Article not found"
    );
  }
  // "Summarize the article in 5 concise bullet points.",



  return askAI(`
Summarize the article in 5 concise bullet points.

Return only improved content.

${article.content}
`);
};

// FIX GRAMMER
const fixGrammar = async (content: string) => {
  return askAI(`
You are an expert English editor.

Analyze the article and correct grammar, spelling, and punctuation.

Return ONLY valid JSON in this format:

{
  "correctedContent": "",
  "suggestions": [
    "",
    ""
  ]
}

Rules:
- Preserve meaning.
- Preserve tone.
- Do not invent facts.
- Do not use Markdown.

Article:
${content}
`);
};

// IMPROVE 
const improveContent = async (
  content: string
) => {

  return askAI(`
Improve the writing quality,
readability and professionalism.

Return only improved content.

${content}
`);
};

// TAG SUGGESTION
const suggestTags = async (
  content: string
) => {

  return askAI(`
Suggest 5 relevant tags.

Return only comma-separated tags.

${content}
`);
};

export const AIService = {
  generateTitle,
  generateSummary,
  fixGrammar,
  improveContent,
  suggestTags,
};