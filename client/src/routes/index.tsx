import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import WriterDashboard from "../pages/writer/Dashboard";
import EditorDashboard from "../pages/editor/Dashboard";
import CreateArticle from "../pages/writer/CreateArticle";
import MyArticles from "../pages/writer/MyArticles";
import PendingArticles from "../pages/editor/PendingArticles";
import ArticleDetails from "../pages/ArticleDetails";
import MyBookmark from "../pages/MyBookmarks";
import AdminDashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Articles from "../pages/admin/Articles";
import EditArticle from "../pages/writer/EditArticle";
import ArticleReview from "../pages/editor/ArticleReview";
import LandingPage from "../pages/LandingPage";


export const router = createBrowserRouter([

  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
  path: "/admin",
  element: (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["admin"]}
      >
        <AdminDashboard />
      </RoleRoute>
    </ProtectedRoute>
  ),
},


{
  path: "/writer",
  element: (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["writer"]}
      >
        <WriterDashboard />
      </RoleRoute>
    </ProtectedRoute>
  ),
},

{
  path: "/editor",
  element: (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["editor"]}
      >
        <EditorDashboard />
      </RoleRoute>
    </ProtectedRoute>
  ),
},

{
  path: "/writer/create",
  element: (
    <ProtectedRoute>
      <CreateArticle />
    </ProtectedRoute>
  ),
},
{
  path: "/writer/articles",
  element: (
    <ProtectedRoute>
      <MyArticles />
    </ProtectedRoute>
  ),
},

{
  path: "/editor/pending",
  element: (
    <ProtectedRoute>
      <PendingArticles />
    </ProtectedRoute>
  ),
},

{
  path: "/",
  element: <LandingPage />,
},

{
path: "/articles/:articleId",
element: <ArticleDetails />,
},

// MyBookmark
{
  path: "/bookmarks",
  element: <MyBookmark/>
}, 

// admin
{
  path: "/admin",
  element: <AdminDashboard />
},

{
  path: "/admin/users",
  element: <Users />
},


{
  path: "/admin/articles",
  element: <Articles />
},

{
  path: "/writer/edit/:articleId",
  element: <EditArticle />
},
{
  path:"/editor/articles/:articleId",
  element:<ArticleReview />

  },
  {
  path:"/home",
  element:<Home />

  },


]);