import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { PiShieldWarningLight } from 'react-icons/pi';
import { DetailPageSkeleton } from '@/Common/Components/Skeletons/DetailPageSkeleton/DetailPageSkeleton';
import { EmptyDetail } from '@/Common/Components/EmptyDetail/EmptyDetail';
import InfoCard from '@/Common/Components/InfoCard/InfoCard';
import { Permify } from '@/Common/Components/Permify';
import StatusBadge from '@/Common/Components/StatusBadge/StatusBadge';
import { Table } from '@/Common/Components/Table';
import type { IColumn } from '@/Common/Components/Table/Interfaces';
import { PERMISSIONS } from '@/Constants/Permissions';
import type { IChapter } from '@/Services/Chapters';
import { BookDrawer } from '../../Components/BookDrawer';
import BookOverview from './Components/BookOverview';
import { useViewBook } from './Hooks/useViewBook';

const chapterColumns: IColumn<IChapter>[] = [
  { id: 'chapterName', label: 'Chapter name', sortable: false, width: '45%' },
  {
    id: 'status',
    label: 'Status',
    sortable: false,
    width: '20%',
    render: (value) => <StatusBadge status="tag" customText={String(value)} fontsize={12} />,
  },
  {
    id: 'createdAt',
    label: 'Created at',
    sortable: false,
    width: '35%',
    render: (value) => new Date(String(value)).toLocaleString(),
  },
];

export default function ViewBook() {
  const { bookId } = useParams<{ bookId: string }>();
  const id = Number(bookId);

  const {
    book,
    bookLoading,
    activeTab,
    handleTabChange,
    chapters,
    totalPages,
    chaptersLoading,
    page,
    pageSize,
    searchTerm,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleChapterNavigate,
    editDrawerOpen,
    handleOpenEditDrawer,
    handleCloseEditDrawer,
  } = useViewBook(id);

  if (bookLoading) {
    return <DetailPageSkeleton />;
  }

  if (!book) {
    return <EmptyDetail message="This book could not be loaded." />;
  }

  return (
    <Permify permissions={PERMISSIONS.BOOKS_READ} redirect={true}>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <InfoCard name={book.bookName} idText={`Book ID: ${book.id}`} />

        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tab label="Overview" />
            <Tab label="Chapters" />
          </Tabs>

          {activeTab === 0 && <BookOverview book={book} onEdit={handleOpenEditDrawer} />}

          {activeTab === 1 && (
            <Table
              data={chapters}
              columns={chapterColumns}
              isHideCheckbox={true}
              isHideActionMenu={true}
              showSearchBarWithFilters={true}
              showFilters={false}
              searchPlaceholder="Search by name..."
              searchTerm={searchTerm}
              handleSearchChange={handleSearchChange}
              isLoading={chaptersLoading}
              showPagination={true}
              page={page}
              totalPages={totalPages}
              rowsPerPage={String(pageSize)}
              onChangePage={handleChangePage}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              emptyStateMessage="No chapters available to display!"
              emptyStateIcon={<Box component={PiShieldWarningLight} sx={{ color: 'warning.main', fontSize: 80 }} />}
              selectableCols={[0]}
              onCellClick={(_colIndex, chapterId) => handleChapterNavigate(chapterId)}
              tableSx={{ borderRadius: 1, mb: '30px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
            />
          )}
        </Box>

        <BookDrawer
          open={editDrawerOpen}
          onClose={handleCloseEditDrawer}
          bookId={id}
          initialData={{
            bookName: book.bookName,
            bookDescription: book.bookDescription ?? '',
          }}
        />
      </Box>
    </Permify>
  );
}
