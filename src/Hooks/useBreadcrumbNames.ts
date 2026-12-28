import { matchPath, useLocation } from 'react-router-dom';
import { useGetProjectQuery } from '@/Services/Projects';
import { useGetTaskQuery } from '@/Services/Tasks';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

const PROJECT_PATH = `${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}/:projectId`;
const TASK_PATH = `${PROJECT_PATH}/${MAIN_ROUTES.TASKS}/:taskId`;

/**
 * Looks up the names of the records in the current URL, so breadcrumbs can show
 * "Website redesign" instead of "1". Add a query here for each new detail page.
 *
 * Both maps use the path up to and including the ID as their key.
 */
export const useBreadcrumbNames = (): {
    names: Record<string, string | undefined>;
    isLoading: Record<string, boolean>;
} => {
    const { pathname } = useLocation();
    const projectMatch = matchPath({ path: PROJECT_PATH, end: false }, pathname);
    const taskMatch = matchPath({ path: TASK_PATH, end: false }, pathname);

    const project = useGetProjectQuery({ id: Number(projectMatch?.params.projectId) }, { skip: !projectMatch });
    const task = useGetTaskQuery({ id: Number(taskMatch?.params.taskId) }, { skip: !taskMatch });

    const names: Record<string, string | undefined> = {};
    const isLoading: Record<string, boolean> = {};

    if (projectMatch) {
        names[projectMatch.pathnameBase] = project.data?.projectName;
        isLoading[projectMatch.pathnameBase] = project.isLoading;
    }
    if (taskMatch) {
        names[taskMatch.pathnameBase] = task.data?.taskName;
        isLoading[taskMatch.pathnameBase] = task.isLoading;
    }

    return { names, isLoading };
};
