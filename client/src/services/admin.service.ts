import api from "./api";

export const getDashboardStats =
  async () => {
    const response =
      await api.get(
        "/admin/dashboard"
      );

    return response.data;
  };

// get al users
export const getAllUsers = async () => {
  const response =
    await api.get("/admin/users");

  return response.data;
};

// role 
export const changeRole = async (
  userId: string,
  role: string
) => {
  const response =
    await api.patch(
      `/admin/users/${userId}/role`,
      { role }
    );

  return response.data;
};

// delete
export const deleteUser = async (
  userId: string
) => {
  const response =
    await api.delete(
      `/admin/users/${userId}`
    );

  return response.data;
};

// block a user from login

export const disableUser = async (
  userId: string
) => {
  const response =
    await api.patch(
      `/admin/users/${userId}/disable`
    );

  return response.data;
};

export const enableUser = async (
  userId: string
) => {
  const response =
    await api.patch(
      `/admin/users/${userId}/enable`
    );

  return response.data;
};

export const getAllArticles =
  async () => {
    const response =
      await api.get(
        "/admin/articles"
      );

    return response.data;
  };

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