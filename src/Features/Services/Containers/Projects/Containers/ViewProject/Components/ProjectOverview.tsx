import Box from '@mui/material/Box';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Button } from '@/Common/Components/Button';
import { DetailRow } from '@/Common/Components/DetailRow/DetailRow';
import { PERMISSIONS } from '@/Constants/Permissions';
import type { IProject } from '@/Services/Projects';

interface ProjectOverviewProps {
  project: IProject;
  onEdit: () => void;
}

export default function ProjectOverview({ project, onEdit }: Readonly<ProjectOverviewProps>) {
  return (
    <Box sx={{
      bgcolor: 'background.paper',
      borderRadius: '0 16px 16px 16px',
      border: '1px solid',
      borderColor: 'divider',
      padding: 2,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
    }}>
      <DetailRow label="Project name" value={project.projectName} />
      <DetailRow label="Description" value={project.projectDescription || 'N/A'} />
      <DetailRow label="Created at" value={new Date(project.createdAt).toLocaleString()} />
      <Box>
        <Button
          variant="outlined"
          size="small"
          startIcon={<EditOutlinedIcon />}
          onClick={onEdit}
          permissions={PERMISSIONS.PROJECTS_MANAGE}
        >
          Edit
        </Button>
      </Box>
    </Box>
  );
}
