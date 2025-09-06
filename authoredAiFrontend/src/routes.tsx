import { createBrowserRouter } from "react-router-dom";
import StartPage from "./Pages/StartPage";
import Layout from "./Components/Layout";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import SingleArticle from "./Pages/SingleArticle";
import AuthorArticles from "./Pages/AuthorArticles";
import Authors from "./Pages/Authors";
import SingleAuthor from "./Pages/SingleAuthor";
import CreateArticle from "./Pages/CreateArticle";
import Admin from "./Pages/Admin/Admin";
import AdminUsers from "./Pages/Admin/AdminUsers";
import AdminEditUser from "./Pages/Admin/AdminEditUser";
import AdminArticles from "./Pages/Admin/AdminArticles";
import NotFound from "./Pages/NotFound";
import ProtectedRoute from "./Components/ProtectedRoute";
import Unauthorized from "./Pages/Unauthorized";
import Articles from './Pages/Articles';

export const routes = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    children: [
        {
            path: "/",
            element: <StartPage />
        },
        {
            path: "/home",
            element: <ProtectedRoute><Home /></ProtectedRoute>
        }, {
            path: "/register",
            element: <Register />
        }, {
            path: "/login",
            element: <Login />
        }, {
            path: "/articles",
            element: <ProtectedRoute><Articles /></ProtectedRoute>
        }, {
            path: "/single-article/:id",
            element: <ProtectedRoute><SingleArticle /></ProtectedRoute>
        }, {
            path: "/authour-article",
            element: <ProtectedRoute><AuthorArticles /></ProtectedRoute>
        }, {
            path: "/authors",
            element: <ProtectedRoute><Authors /></ProtectedRoute>
        }, {
            path: "/articles/author/:id",
            element: <ProtectedRoute><SingleAuthor /></ProtectedRoute>
        }, {
            path: "/create-article",
            element: <ProtectedRoute><CreateArticle /></ProtectedRoute>
        }, {
            path: "/admin",
            element: <ProtectedRoute requiredRole="admin"><Admin /></ProtectedRoute>
        }, {
            path: "/admin-users",
            element: <ProtectedRoute requiredRole="admin"><AdminUsers /></ProtectedRoute>
        }, {
            path: "/admin-user-edit/:id",
            element: <ProtectedRoute requiredRole="admin"><AdminEditUser /></ProtectedRoute>
        }, {
            path: "/admin-article",
            element: <ProtectedRoute requiredRole="admin"><AdminArticles /></ProtectedRoute>
        }, {
            path: "/unauthorized",
            element: <Unauthorized />
        },
        {
            path: "*",
            element: <NotFound />
        },

    ]
}])