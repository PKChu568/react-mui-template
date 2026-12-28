import Box from '@mui/material/Box';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Button } from '@/Common/Components/Button';
import { DetailRow } from '@/Common/Components/DetailRow/DetailRow';
import { PERMISSIONS } from '@/Constants/Permissions';
import type { IBook } from '@/Services/Books';

interface BookOverviewProps {
  book: IBook;
  onEdit: () => void;
}

export default function BookOverview({ book, onEdit }: Readonly<BookOverviewProps>) {
  return (
    <Box sx={{
      bgcolor: 'background.paper',
      borderRadius: 1,
      border: '1px solid',
      borderColor: 'divider',
      padding: 2,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
    }}>
      <DetailRow label="Book name" value={book.bookName} />
      <DetailRow label="Description" value={book.bookDescription || 'N/A'} />
      <DetailRow label="Created at" value={new Date(book.createdAt).toLocaleString()} />
      <Box>
        <Button
          variant="outlined"
          size="small"
          startIcon={<EditOutlinedIcon />}
          onClick={onEdit}
          permissions={PERMISSIONS.BOOKS_MANAGE}
        >
          Edit
        </Button>
      </Box>
    </Box>
  );
}
