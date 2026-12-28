import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { Button } from '@/Common/Components/Button';
import { DetailPageSkeleton } from '@/Common/Components/Skeletons/DetailPageSkeleton/DetailPageSkeleton';
import { DetailRow } from '@/Common/Components/DetailRow/DetailRow';
import { EmptyDetail } from '@/Common/Components/EmptyDetail/EmptyDetail';
import InfoCard from '@/Common/Components/InfoCard/InfoCard';
import { Permify } from '@/Common/Components/Permify';
import { PERMISSIONS } from '@/Constants/Permissions';
import { useViewTask } from './Hooks/useViewTask';

export default function ViewTask() {
  const { taskId } = useParams<{ taskId: string }>();
  const { task, taskLoading, isUpdating, handleToggleStatus } = useViewTask(Number(taskId));

  if (taskLoading) {
    return <DetailPageSkeleton />;
  }

  if (!task) {
    return <EmptyDetail message="This task could not be loaded." />;
  }

  return (
    <Permify permissions={PERMISSIONS.PROJECTS_READ} redirect={true}>
      <Box sx={{ mt: 2 }}>
        <InfoCard name={task.taskName} idText={`Task ID: ${task.id}`} statusText={task.status} />

        <Box sx={{
          mt: '32px',
          mx: 3.5,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          bgcolor: 'background.paper',
          borderRadius: '16px',
          border: '1px solid',
          borderColor: 'divider',
        }}>
          <DetailRow label="Description" value={task.taskDescription || 'N/A'} />
          <DetailRow label="Created at" value={new Date(task.createdAt).toLocaleString()} />
          <Box>
            <Button
              variant="contained"
              size="small"
              loading={isUpdating}
              onClick={handleToggleStatus}
              permissions={PERMISSIONS.PROJECTS_MANAGE}
            >
              {task.status === 'Open' ? 'Mark as done' : 'Reopen'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Permify>
  );
}
