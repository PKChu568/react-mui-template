import { matchPath, useLocation } from 'react-router-dom';
import { useGetBookQuery } from '@/Services/Books';
import { useGetChapterQuery } from '@/Services/Chapters';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

const BOOK_PATH = `${MAIN_ROUTES.LIBRARY}/${MAIN_ROUTES.BOOKS}/:bookId`;
const CHAPTER_PATH = `${BOOK_PATH}/${MAIN_ROUTES.CHAPTERS}/:chapterId`;

/**
 * Looks up the names of the records in the current URL, so breadcrumbs can show
 * "The Paper Lighthouse" instead of "1". Add a query here for each new detail page.
 *
 * Both maps use the path up to and including the ID as their key.
 */
export const useBreadcrumbNames = (): {
    names: Record<string, string | undefined>;
    isLoading: Record<string, boolean>;
} => {
    const { pathname } = useLocation();
    const bookMatch = matchPath({ path: BOOK_PATH, end: false }, pathname);
    const chapterMatch = matchPath({ path: CHAPTER_PATH, end: false }, pathname);

    const book = useGetBookQuery({ id: Number(bookMatch?.params.bookId) }, { skip: !bookMatch });
    const chapter = useGetChapterQuery({ id: Number(chapterMatch?.params.chapterId) }, { skip: !chapterMatch });

    const names: Record<string, string | undefined> = {};
    const isLoading: Record<string, boolean> = {};

    if (bookMatch) {
        names[bookMatch.pathnameBase] = book.data?.bookName;
        isLoading[bookMatch.pathnameBase] = book.isLoading;
    }
    if (chapterMatch) {
        names[chapterMatch.pathnameBase] = chapter.data?.chapterName;
        isLoading[chapterMatch.pathnameBase] = chapter.isLoading;
    }

    return { names, isLoading };
};
