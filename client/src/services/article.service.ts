import api from "./api";

export const createArticle = async (
  data: {
    title: string;
    content: string;
  }
) => {
  const response = await api.post(
    "/article/create",
    data
  );

  return response.data;
};

// GET ARTICLES
export const getMyArticles =
  async () => {
    const response =
      await api.get(
        "/article/my-articles"
      );

    return response.data;
  };

// SUBMIT ARTICLES
export const submitArticle = async (
  articleId: string
) => {
  const response = await api.patch(
    `/article/${articleId}/submit`
  );

  return response.data;
};

// edit / update article 
export const updateArticle = (
  articleId: string,
  data: {
    title: string;
    content: string;
  }
) =>
  api.patch(
    `/article/edit/${articleId}`,
    data
  );


//============================================================================[ E D I T O R ]
export const getPendingArticles =
  async () => {
    const response =
      await api.get(
        "/article/pending"
      );

    return response.data;
  };

  export const approveArticle =
  async (
    articleId: string
  ) => {
    const response =
      await api.patch(
        `/article/${articleId}/approve`
      );

    return response.data;
  };

export const rejectArticle = (
  articleId: string,
  review: string
) =>
  api.patch(
    `/article/${articleId}/reject`,
    {
      review,
    }
  );

  // approved articles for all
  export const getApprovedArticles = async () => {
    const response =
      await api.get(
        "/article/articles/public"
      );

    return response.data;
  };

//
export const getArticleById = async (
    articleId: string
  ) => {
    const response = await api.get(`/article/${articleId}`);
    return response.data;
  };

// get feedback likes and dislikes
export const getFeedbackStats = async (
  articleId: string
) => {
  const response = await api.get(
    `/feedback/${articleId}`
  );

  return response.data;
};

export const likeArticle = async (
  articleId: string
) => {
  const response = await api.post(
    `/feedback/${articleId}/like`
  );

  return response.data;
};

export const dislikeArticle = async (
  articleId: string
) => {
  const response = await api.post(
    `/feedback/${articleId}/dislike`
  );

  return response.data;
};

// comment
export const getComments = async (
  articleId: string
) => {
  const response =
    await api.get(
      `/comment/${articleId}`
    );

  return response.data;
};

export const createComment = async (
  articleId: string,
  content: string
) => {
  const response =
    await api.post(
      `/comment/${articleId}`,
      { content }
    );

  return response.data;
};

// bookmark

export const toggleBookmark = async (
  articleId: string
) => {
  const response = await api.post(
    `/bookmark/${articleId}`
  );

  return response.data;
};

export const getBookmarks = async () => {
  const response = await api.get(
    "/bookmark/my"
  );

  return response.data;
};

// ai service
export const getSummary = async (
  articleId: string
) => {
  const response = await api.post(
    `/ai/summary`,{articleId}
  );

  return response.data;
};

// delete article
export const deleteArticle =
  async (
    articleId: string
  ) => {
    const response =
      await api.delete(
        `/admin/articles/${articleId}`
      );

    return response.data;
  };

export const deleteArticle2 = (
  articleId: string
) =>
  api.delete(
    `/article/${articleId}`
  );





