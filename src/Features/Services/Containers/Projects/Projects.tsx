import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Typography, Stack, IconButton, Divider } from '@mui/material';
import { Table } from '../../../../Common/Components/Table';
import type { IColumn, RowMenuItem } from '../../../../Common/Components/Table/Interfaces';
import type { SearchBarButton } from '../../../../Common/Components/Table/Interfaces/TableProps';
import type { IProjectListItem } from '../../../../Services/Projects/Interfaces';
import { DeleteConfirmationDialog } from '../../../../Common/Components/Dialogs/DeleteConfirmationDialog';
import { Drawer } from '../../../../Common/Components/Drawer/CommonDrawer';
import { ProjectDrawer } from './Components/ProjectDrawer';
import useProjects from './Hooks/useProjects';
import { Permify, usePermissions } from '../../../../Common/Components/Permify';
import { PERMISSIONS } from '../../../../Constants/Permissions';

type ProjectItem = IProjectListItem;

export default function Projects() {
  const { hasPermission } = usePermissions();
  const canManage = hasPermission(PERMISSIONS.PROJECTS_MANAGE);

  const {
    projectsResponse,
    isFetching,
    isLoading,
    isDeleting,
    searchTerm,
    order,
    orderBy,
    page,
    pageSize,
    handleSearchChange,
    handleRequestSort,
    handleChangePage,
    handleChangeRowsPerPage,
    selected,
    handleSelectAllClick,
    handleClick,
    drawerOpen,
    selectedProject,
    selectedProjectId,
    handleOpenCreateDrawer,
    handleDrawerClose,
    singleDeleteDialogOpen,
    multiDeleteDialogOpen,
    itemsToDelete,
    handleDeleteSelected,
    handleCloseDeleteDialog,
    handleCloseMultiDeleteDrawer,
    handleConfirmDelete,
    handleRemoveItemFromDeleteList,
    handleRowAction,
    handleRowNavigate,
  } = useProjects();

  const projectData: ProjectItem[] =
    projectsResponse?.items ?? [];

  // Table columns
  const columns: IColumn<ProjectItem>[] = [
    {
      id: 'projectName',
      label: 'Name',
      sortable: true,
      width: '25%',
    },
    {
      id: 'projectDescription',
      label: 'Description',
      sortable: false,
      width: '45%',
      render: (value) => {
        const desc = typeof value === 'string' ? value : '—';
        return (
          <Typography
            variant="body2"
            sx={{
              maxWidth: 420,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            title={desc}
          >
            {desc}
          </Typography>
        );
      },
    },
    {
      id: 'createdAt',
      label: 'Created at',
      sortable: true,
      width: '30%',
      render: (value) => {
        if (!value) return '—';
        try {
          const date = new Date(value as string);
          const dd = String(date.getDate()).padStart(2, '0');
          const mm = String(date.getMonth() + 1).padStart(2, '0');
          const yyyy = date.getFullYear();
          const hh = String(date.getHours()).padStart(2, '0');
          const min = String(date.getMinutes()).padStart(2, '0');
          const ss = String(date.getSeconds()).padStart(2, '0');
          return `${dd}-${mm}-${yyyy} ${hh}:${min}:${ss}`;
        } catch {
          return typeof value === 'string' ? value : '—';
        }
      },
    },
  ];

  const buttons: SearchBarButton[] = [
    {
      id: 'add',
      label: 'Project',
      icon: <AddIcon />,
      variant: 'contained',
      color: 'contrasted',
      permissions: PERMISSIONS.PROJECTS_MANAGE,
    },
  ];

  if (selected.length > 0) {
    buttons.unshift({
      id: 'delete',
      label: `Delete (${selected.length})`,
      icon: <DeleteOutlineOutlinedIcon />,
      variant: 'outlined',
      color: 'error',
      permissions: PERMISSIONS.PROJECTS_MANAGE,
    });
  }

  const deleteDialogProjectName =
    itemsToDelete.length === 1
      ? (projectData.find((rg) => rg.id === itemsToDelete[0])
        ?.projectName ?? 'this project')
      : '';

  const rowMenuItems: RowMenuItem<ProjectItem>[] = [
    {
      id: 'edit',
      label: 'Edit',
      icon: <EditOutlinedIcon fontSize="small" />,
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: <DeleteOutlineOutlinedIcon fontSize="small" />,
      color: 'error',
    },
  ];

  const filteredRowMenuItems = rowMenuItems.filter(item => canManage || (item.id !== 'edit' && item.id !== 'delete'));

  return (
    <Permify permissions={PERMISSIONS.PROJECTS_READ} redirect={true}>
      <Box sx={{ px: 2, py: 1, height: '100%', overflow: 'hidden' }}>
        {/* Page header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={700} color="text.heading" sx={{ mb: 2 }}>
            Projects
          </Typography>
          <Divider />
        </Box>

        {/* Table */}
        <Table
          data={projectData}
          columns={columns}
          selectableCols={[0]}
          isHideCheckbox={!canManage}
          selected={selected}
          onHandleSelectAllClick={handleSelectAllClick}
          onHandleClick={handleClick}
          onCellClick={(_colIndex, rowId) => handleRowNavigate(Number(rowId))}
          isHideActionMenu={!canManage}
          rowMenuItems={filteredRowMenuItems}
          onRowMenuAction={handleRowAction}
          maxHeight="calc(100vh - 235px)"
          showSearchBarWithFilters={true}
          searchPlaceholder="Search by name..."
          showFilters={false}
          buttons={buttons}
          onButtonClick={(id) => {
            if (id === 'add') handleOpenCreateDrawer();
            if (id === 'delete') handleDeleteSelected();
          }}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
          order={order}
          orderBy={orderBy as keyof ProjectItem | undefined}
          onHandleRequestSort={(event, property) =>
            handleRequestSort(event, property)
          }
          isLoading={isFetching || isLoading}
          showPagination={true}
          page={page}
          rowsPerPage={String(pageSize)}
          totalPages={Math.ceil(
            (projectsResponse?.totalCount ?? 0) / pageSize,
          )}
          onChangePage={handleChangePage}
          onChangeRowsPerPage={handleChangeRowsPerPage}
          initialPageProps={{
            title: "No projects available to display!",
            subtitle: "Create a project to start adding tasks.",
            icon: EditOutlinedIcon,
            isDisablePlusIcon: true,
            buttonText: "Project",
            onButtonClick: handleOpenCreateDrawer,
            permissions: PERMISSIONS.PROJECTS_MANAGE,
          }}
        />

        {/* Create / Edit drawer */}
        <ProjectDrawer
          open={drawerOpen}
          onClose={handleDrawerClose}
          initialData={selectedProject}
          projectId={selectedProjectId}
        />

        <DeleteConfirmationDialog
          open={singleDeleteDialogOpen}
          onClose={handleCloseDeleteDialog}
          onConfirm={() => {
            void handleConfirmDelete();
          }}
          title="Delete Project"
          content={`Are you sure you want to delete "${deleteDialogProjectName}"?`}
          subContent="This action is permanent and cannot be undone."
          isLoading={isDeleting}
        />

        {/* Multi-delete drawer */}
        <Drawer
          open={multiDeleteDialogOpen}
          onClose={handleCloseMultiDeleteDrawer}
          title="Delete Projects"
          primaryAction={{
            label: 'Delete',
            onClick: handleConfirmDelete,
            color: 'error',
            loading: isDeleting,
          }}
          secondaryAction={{
            label: 'Cancel',
            onClick: handleCloseMultiDeleteDrawer,
            disabled: isDeleting,
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
            <Box>
              <Typography variant="body2" color="text.primary" sx={{ mb: 2 }}>
                Are you sure you want to delete these projects?
              </Typography>

              <Stack spacing={1}>
                {projectData
                  .filter((rg) => itemsToDelete.includes(rg.id))
                  .map((rg) => (
                    <Box
                      key={rg.id}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1,
                        pr: 1.5,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 1,
                        bgcolor: 'background.paper'
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="body2" fontWeight={500}>
                          {rg.projectName}
                        </Typography>
                      </Box>
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveItemFromDeleteList(rg.id)}
                        aria-label="remove item"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
              </Stack>
            </Box>

            <Box sx={{ mt: 'auto', pt: 4 }}>
              <Typography variant="body2" color="text.secondary">
                This action is permanent and cannot be undone.
              </Typography>
              <Box component="ul" sx={{ pl: 2, m: 0, mt: 0.5 }}>
                <Typography component="li" variant="body2" color="text.secondary">
                  This also deletes the tasks in these projects.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Drawer>
      </Box>
    </Permify>
  );
}
