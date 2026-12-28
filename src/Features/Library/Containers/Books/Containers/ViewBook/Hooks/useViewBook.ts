import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SelectChangeEvent } from '@mui/material';
import { useGetBookQuery } from '@/Services/Books';
import { useGetChaptersQuery } from '@/Services/Chapters';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

export function useViewBook(bookId: number) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);

  const { data: book, isLoading: bookLoading } = useGetBookQuery({ id: bookId });
  const { data: chaptersResponse, isFetching: chaptersLoading } = useGetChaptersQuery({ bookId, page, pageSize, searchTerm });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleChangePage = (_event: React.ChangeEvent<unknown>, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: SelectChangeEvent) => {
    setPageSize(Number.parseInt(event.target.value, 10));
    setPage(1);
  };

  const handleChapterNavigate = (chapterId: number) => {
    navigate(`${MAIN_ROUTES.LIBRARY}/${MAIN_ROUTES.BOOKS}/${bookId}/${MAIN_ROUTES.CHAPTERS}/${chapterId}`);
  };

  return {
    book,
    bookLoading,
    activeTab,
    handleTabChange,
    chapters: chaptersResponse?.items ?? [],
    totalPages: chaptersResponse?.totalPages ?? 0,
    chaptersLoading,
    page,
    pageSize,
    searchTerm,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleChapterNavigate,
    editDrawerOpen,
    handleOpenEditDrawer: () => setEditDrawerOpen(true),
    handleCloseEditDrawer: () => setEditDrawerOpen(false),
  };
}
