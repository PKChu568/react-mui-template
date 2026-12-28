import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAIN_ROUTES } from '../../../../../Constants/MainRoutes';
import type { SelectChangeEvent } from '@mui/material';
import type { IProjectListItem } from '../../../../../Services/Projects/Interfaces';
import {
    useGetProjectsQuery,
    useDeleteProjectMutation,
} from '../../../../../Services/Projects/ProjectsApi';
import { toast } from '@/Common/Components/ToastMessages';
import {
    ProjectDeleteSuccess,
    ProjectDeleteError,
    ProjectsDeleteSuccess,
} from '../../../../../Constants/ToastMessages';

export interface ProjectFormData {
    projectName: string;
    projectDescription: string;
}

export function useProjects() {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [order, setOrder] = useState<'asc' | 'desc'>('desc');
    const [orderBy, setOrderBy] = useState<string | undefined>('createdAt');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // Selection state
    const [selected, setSelected] = useState<number[]>([]);

    // Drawer state (create / edit)
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<
        ProjectFormData | undefined
    >(undefined);
    const [selectedProjectId, setSelectedProjectId] = useState<
        number | undefined
    >(undefined);

    // Delete state
    const [singleDeleteDialogOpen, setSingleDeleteDialogOpen] = useState(false);
    const [multiDeleteDialogOpen, setMultiDeleteDialogOpen] = useState(false);
    const [itemsToDelete, setItemsToDelete] = useState<number[]>([]);

    // RTK Query
    const numericOrder = order === 'asc' ? 1 : 0;
    const { data: projectsResponse, isFetching, isLoading } =
        useGetProjectsQuery({
            page,
            pageSize,
            searchTerm,
            orderBy,
            order: numericOrder,
        });

    const [deleteProject, { isLoading: isDeleting }] =
        useDeleteProjectMutation();

    // ─── Handlers ────────────────────────────────────────────────────────────

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setPage(1);
    };

    const handleRequestSort = (
        _event?: React.MouseEvent<unknown>,
        property?: string | number,
    ) => {
        if (property) {
            setOrderBy(String(property));
        }
        setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    };

    const handleChangePage = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: SelectChangeEvent) => {
        setPageSize(Number.parseInt(event.target.value, 10));
        setPage(1);
    };

    // Selection
    const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked && projectsResponse?.items) {
            const newSelected = projectsResponse.items.map((n) => n.id);
            setSelected(newSelected);
            return;
        }
        setSelected([]);
    };

    const handleClick = (_event: React.MouseEvent<unknown>, id: string | number) => {
        const numericId = Number(id);
        const selectedIndex = selected.indexOf(numericId);
        let newSelected: number[] = [];

        if (selectedIndex === -1) {
            newSelected = newSelected.concat(selected, numericId);
        } else if (selectedIndex === 0) {
            newSelected = newSelected.concat(selected.slice(1));
        } else if (selectedIndex === selected.length - 1) {
            newSelected = newSelected.concat(selected.slice(0, -1));
        } else if (selectedIndex > 0) {
            newSelected = newSelected.concat(
                selected.slice(0, selectedIndex),
                selected.slice(selectedIndex + 1),
            );
        }
        setSelected(newSelected);
    };

    // Drawer (create / edit)
    const handleOpenCreateDrawer = () => {
        setSelectedProject(undefined);
        setSelectedProjectId(undefined);
        setDrawerOpen(true);
    };

    const handleDrawerClose = () => {
        setDrawerOpen(false);
        setSelectedProject(undefined);
        setSelectedProjectId(undefined);
    };

    // Row action menu
    const handleRowAction = (actionId: string, row: IProjectListItem) => {
        if (actionId === 'edit') {
            setSelectedProjectId(row.id);
            setSelectedProject({
                projectName: row.projectName,
                projectDescription: row.projectDescription ?? '',
            });
            setDrawerOpen(true);
        } else if (actionId === 'delete') {
            setItemsToDelete([row.id]);
            setSingleDeleteDialogOpen(true);
        }
    };

    // Multi-delete (toolbar Delete button)
    const handleDeleteSelected = () => {
        if (selected.length > 0) {
            setItemsToDelete(selected);
            setMultiDeleteDialogOpen(true);
        }
    };

    const handleCloseDeleteDialog = () => {
        setSingleDeleteDialogOpen(false);
        setItemsToDelete([]);
    };

    const handleCloseMultiDeleteDrawer = () => {
        setMultiDeleteDialogOpen(false);
        setItemsToDelete([]);
    };

    const handleRemoveItemFromDeleteList = (id: number) => {
        setItemsToDelete((prev) => {
            const newList = prev.filter((item) => item !== id);
            if (newList.length === 0) {
                setMultiDeleteDialogOpen(false);
            }
            return newList;
        });
    };

    const handleConfirmDelete = async () => {
        if (itemsToDelete.length === 0) return;
        const isSingle = itemsToDelete.length === 1;

        try {
            // The API deletes one project per request
            await Promise.all(
                itemsToDelete.map((id) => deleteProject({ id }).unwrap()),
            );
            toast.success(
                isSingle ? ProjectDeleteSuccess : ProjectsDeleteSuccess,
            );
            setSelected((prev) => prev.filter((id) => !itemsToDelete.includes(id)));
            setSingleDeleteDialogOpen(false);
            setMultiDeleteDialogOpen(false);
            setItemsToDelete([]);
        } catch {
            toast.error(ProjectDeleteError);
        }
    };

    const navigate = useNavigate();

    const handleRowNavigate = (rowId: number) => {
        navigate(`${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}/${rowId.toString()}`);
    };

    return {
        // data
        projectsResponse,
        isFetching,
        isLoading,
        isDeleting,
        // search / sort / pagination
        searchTerm,
        order,
        orderBy,
        page,
        pageSize,
        handleSearchChange,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage,
        // selection
        selected,
        handleSelectAllClick,
        handleClick,
        // drawer
        drawerOpen,
        selectedProject,
        selectedProjectId,
        handleOpenCreateDrawer,
        handleDrawerClose,
        // delete
        singleDeleteDialogOpen,
        multiDeleteDialogOpen,
        itemsToDelete,
        handleDeleteSelected,
        handleCloseDeleteDialog,
        handleCloseMultiDeleteDrawer,
        handleConfirmDelete,
        handleRemoveItemFromDeleteList,
        // row action
        handleRowAction,
        handleRowNavigate,
    } as const;
}

export default useProjects;
