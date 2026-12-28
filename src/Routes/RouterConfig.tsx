import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { BaseLayout } from "../Layouts/BaseLayout/BaseLayout";
import Overview from "../Features/Overview/Overview";
import Services from "../Features/Services/Services";
import { Projects } from "../Features/Services/Containers/Projects";
import { ViewProject } from "../Features/Services/Containers/Projects/Containers/ViewProject";
import { ViewTask } from "../Features/Services/Containers/Projects/Containers/ViewProject/Containers/ViewTask";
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
                path: MAIN_ROUTES.SERVICES,
                children: [
                    {
                        index: true,
                        element: <Services />,
                    },
                    {
                        path: MAIN_ROUTES.PROJECTS,
                        element: <Projects />,
                    },
                    {
                        path: `${MAIN_ROUTES.PROJECTS}/:projectId`,
                        element: <ViewProject />,
                    },
                    {
                        path: `${MAIN_ROUTES.PROJECTS}/:projectId/${MAIN_ROUTES.TASKS}/:taskId`,
                        element: <ViewTask />,
                    },
                ],
            },
            {
                path: MAIN_ROUTES.SETTINGS,
                children: [
                    {
                        index: true,
                        element: <Navigate to={MAIN_ROUTES.APPEARANCE} replace />,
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
