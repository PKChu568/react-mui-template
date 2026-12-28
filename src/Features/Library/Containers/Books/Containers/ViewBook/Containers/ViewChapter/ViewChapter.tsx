import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { Button } from '@/Common/Components/Button';
import { DetailPageSkeleton } from '@/Common/Components/Skeletons/DetailPageSkeleton/DetailPageSkeleton';
import { DetailRow } from '@/Common/Components/DetailRow/DetailRow';
import { EmptyDetail } from '@/Common/Components/EmptyDetail/EmptyDetail';
import InfoCard from '@/Common/Components/InfoCard/InfoCard';
import { Permify } from '@/Common/Components/Permify';
import { PERMISSIONS } from '@/Constants/Permissions';
import { useViewChapter } from './Hooks/useViewChapter';

export default function ViewChapter() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const { chapter, chapterLoading, isUpdating, handleToggleStatus } = useViewChapter(Number(chapterId));

  if (chapterLoading) {
    return <DetailPageSkeleton />;
  }

  if (!chapter) {
    return <EmptyDetail message="This chapter could not be loaded." />;
  }

  return (
    <Permify permissions={PERMISSIONS.BOOKS_READ} redirect={true}>
      <Box>
        <InfoCard name={chapter.chapterName} idText={`Chapter ID: ${chapter.id}`} statusText={chapter.status} />

        <Box sx={{
          mt: 3,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          bgcolor: 'background.paper',
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
        }}>
          <DetailRow label="Description" value={chapter.chapterDescription || 'N/A'} />
          <DetailRow label="Created at" value={new Date(chapter.createdAt).toLocaleString()} />
          <Box>
            <Button
              variant="contained"
              size="small"
              loading={isUpdating}
              onClick={handleToggleStatus}
              permissions={PERMISSIONS.BOOKS_MANAGE}
            >
              {chapter.status === 'Unread' ? 'Mark as read' : 'Mark as unread'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Permify>
  );
}
