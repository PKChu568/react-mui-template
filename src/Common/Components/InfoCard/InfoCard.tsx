import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

interface InfoCardProps {
  name: string;
  idText: string;
  statusText?: string;
}

export default function InfoCard({ name, idText, statusText }: InfoCardProps) {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        p: 3,
      }}
    >
      <Box>
        <Typography variant="h6" fontWeight={700} color="text.heading">
          {name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {idText}
        </Typography>
      </Box>
      {statusText && <Chip label={statusText} color="primary" variant="outlined" />}
    </Box>
  );
}
