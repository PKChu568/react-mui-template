import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SelectChangeEvent } from '@mui/material';
import { useGetProjectQuery } from '@/Services/Projects';
import { useGetTasksQuery } from '@/Services/Tasks';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

export function useViewProject(projectId: number) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);

  const { data: project, isLoading: projectLoading } = useGetProjectQuery({ id: projectId });
  const { data: tasksResponse, isFetching: tasksLoading } = useGetTasksQuery({ projectId, page, pageSize, searchTerm });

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

  const handleTaskNavigate = (taskId: number) => {
    navigate(`${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}/${projectId}/${MAIN_ROUTES.TASKS}/${taskId}`);
  };

  return {
    project,
    projectLoading,
    activeTab,
    handleTabChange,
    tasks: tasksResponse?.items ?? [],
    totalPages: tasksResponse?.totalPages ?? 0,
    tasksLoading,
    page,
    pageSize,
    searchTerm,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleTaskNavigate,
    editDrawerOpen,
    handleOpenEditDrawer: () => setEditDrawerOpen(true),
    handleCloseEditDrawer: () => setEditDrawerOpen(false),
  };
}
