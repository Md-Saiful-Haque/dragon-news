import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../Pages/Home";
import Category from "../Pages/Category";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout /> ,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/category/:id',
                Component: Category,
                loader: () => fetch('/news.json')
            }
        ]
    }
])