import { RouterProvider } from "react-router-dom";
import { Router } from "../../Routes/Routes";

export const MainLayout = () => {
    return (
        <RouterProvider router={Router} />
    );
}