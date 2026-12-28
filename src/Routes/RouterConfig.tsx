import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { BaseLayout } from "../Layouts/BaseLayout/BaseLayout";
import Overview from "../Features/Overview/Overview";
import Library from "../Features/Library/Library";
import { Books } from "../Features/Library/Containers/Books";
import { ViewBook } from "../Features/Library/Containers/Books/Containers/ViewBook";
import { ViewChapter } from "../Features/Library/Containers/Books/Containers/ViewBook/Containers/ViewChapter";
import { Account } from "../Features/Settings/Containers/Account";
import { Appearance } from "../Features/Settings/Containers/Appearance";
import RequireAuth from "../Authentication/RequireAuth";
import SigninCallback from "../Authentication/SigninCallback";
import { MAIN_ROUTES } from "../Constants/MainRoutes";
import NotFound from "../Common/Components/NotFound/NotFound";
import Unauthorized from "../Common/Components/Unauthorized/Unauthorized";

export const ROUTER_CONFIG: RouteObject[] = [
    {
        path: MAIN_ROUTES.UNAUTHORIZED,
        element: <Unauthorized />,
    },
    {
        path: MAIN_ROUTES.SIGNIN,
        element: <SigninCallback />,
    },
    {
        path: "/",
        element: <RequireAuth><BaseLayout /></RequireAuth>,
        children: [
            {
                index: true,
                element: <Navigate to={MAIN_ROUTES.OVERVIEW} replace />,
            },
            {
                path: MAIN_ROUTES.OVERVIEW,
                element: <Overview />,
            },
            {
                path: MAIN_ROUTES.LIBRARY,
                children: [
                    {
                        index: true,
                        element: <Library />,
                    },
                    {
                        path: MAIN_ROUTES.BOOKS,
                        element: <Books />,
                    },
                    {
                        path: `${MAIN_ROUTES.BOOKS}/:bookId`,
                        element: <ViewBook />,
                    },
                    {
                        path: `${MAIN_ROUTES.BOOKS}/:bookId/${MAIN_ROUTES.CHAPTERS}/:chapterId`,
                        element: <ViewChapter />,
                    },
                ],
            },
            {
                path: MAIN_ROUTES.SETTINGS,
                children: [
                    {
                        index: true,
                        element: <Navigate to={MAIN_ROUTES.ACCOUNT} replace />,
                    },
                    {
                        path: MAIN_ROUTES.ACCOUNT,
                        element: <Account />,
                    },
                    {
                        path: MAIN_ROUTES.APPEARANCE,
                        element: <Appearance />,
                    },
                ],
            },
        ],
    },
    {
        path: "*",
        element: <NotFound />,
    },
];
