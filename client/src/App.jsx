import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/shared/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import { useEffect } from "react";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/about",
                element: <About />,
            },
        ],
    },
]);

function App() {
    useEffect(() => {
        document.body.classList.add("dark");
    }, []);

    return <RouterProvider router={router} />;
}

export default App;
