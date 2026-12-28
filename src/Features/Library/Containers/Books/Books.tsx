import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Typography, Stack, IconButton, Divider } from '@mui/material';
import { Table } from '../../../../Common/Components/Table';
import type { IColumn, RowMenuItem } from '../../../../Common/Components/Table/Interfaces';
import type { SearchBarButton } from '../../../../Common/Components/Table/Interfaces/TableProps';
import type { IBookListItem } from '../../../../Services/Books/Interfaces';
import { DeleteConfirmationDialog } from '../../../../Common/Components/Dialogs/DeleteConfirmationDialog';
import { Drawer } from '../../../../Common/Components/Drawer/CommonDrawer';
import { BookDrawer } from './Components/BookDrawer';
import { LuBook } from 'react-icons/lu';
import useBooks from './Hooks/useBooks';
import { Permify, usePermissions } from '../../../../Common/Components/Permify';
import { PERMISSIONS } from '../../../../Constants/Permissions';

type BookItem = IBookListItem;

export default function Books() {
  const { hasPermission } = usePermissions();
  const canManage = hasPermission(PERMISSIONS.BOOKS_MANAGE);

  const {
    booksResponse,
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
    selectedBook,
    selectedBookId,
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
  } = useBooks();

  const bookData: BookItem[] =
    booksResponse?.items ?? [];

  // Table columns
  const columns: IColumn<BookItem>[] = [
    {
      id: 'bookName',
      label: 'Name',
      sortable: true,
      width: '25%',
    },
    {
      id: 'bookDescription',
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
      label: 'Book',
      icon: <AddIcon />,
      variant: 'contained',
      color: 'contrasted',
      permissions: PERMISSIONS.BOOKS_MANAGE,
    },
  ];

  if (selected.length > 0) {
    buttons.unshift({
      id: 'delete',
      label: `Delete (${selected.length})`,
      icon: <DeleteOutlineOutlinedIcon />,
      variant: 'outlined',
      color: 'error',
      permissions: PERMISSIONS.BOOKS_MANAGE,
    });
  }

  const deleteDialogBookName =
    itemsToDelete.length === 1
      ? (bookData.find((rg) => rg.id === itemsToDelete[0])
        ?.bookName ?? 'this book')
      : '';

  const rowMenuItems: RowMenuItem<BookItem>[] = [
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
    <Permify permissions={PERMISSIONS.BOOKS_READ} redirect={true}>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        {/* Page header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={700} color="text.heading" sx={{ mb: 2 }}>
            Books
          </Typography>
          <Divider />
        </Box>

        {/* Table */}
        <Table
          data={bookData}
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
          tableSx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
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
          orderBy={orderBy as keyof BookItem | undefined}
          onHandleRequestSort={(event, property) =>
            handleRequestSort(event, property)
          }
          isLoading={isFetching || isLoading}
          showPagination={true}
          page={page}
          rowsPerPage={String(pageSize)}
          totalPages={Math.ceil(
            (booksResponse?.totalCount ?? 0) / pageSize,
          )}
          onChangePage={handleChangePage}
          onChangeRowsPerPage={handleChangeRowsPerPage}
          initialPageProps={{
            title: "No books available to display!",
            subtitle: "Create a book to start adding chapters.",
            icon: LuBook,
            isDisablePlusIcon: true,
            buttonText: "Book",
            onButtonClick: handleOpenCreateDrawer,
            permissions: PERMISSIONS.BOOKS_MANAGE,
          }}
        />

        {/* Create / Edit drawer */}
        <BookDrawer
          open={drawerOpen}
          onClose={handleDrawerClose}
          initialData={selectedBook}
          bookId={selectedBookId}
        />

        <DeleteConfirmationDialog
          open={singleDeleteDialogOpen}
          onClose={handleCloseDeleteDialog}
          onConfirm={() => {
            void handleConfirmDelete();
          }}
          title="Delete Book"
          content={`Are you sure you want to delete "${deleteDialogBookName}"?`}
          subContent="This action is permanent and cannot be undone."
          isLoading={isDeleting}
        />

        {/* Multi-delete drawer */}
        <Drawer
          open={multiDeleteDialogOpen}
          onClose={handleCloseMultiDeleteDrawer}
          title="Delete Books"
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
                Are you sure you want to delete these books?
              </Typography>

              <Stack spacing={1}>
                {bookData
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
                          {rg.bookName}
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
                  This also deletes the chapters in these books.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Drawer>
      </Box>
    </Permify>
  );
}
