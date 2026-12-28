import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

interface InfoCardProps {
  name: string;
  idText: string;
  statusText?: string;
}

export default function InfoCard({
  name,
  idText,
  statusText,
}: InfoCardProps) {
  return (
    <Box
      sx={{
        height: 108,
        bgcolor: 'background.paper',
        borderRadius: '16px',
        border: '1px solid',
        borderColor: 'divider',
        mx: 3.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pl: '37px',
        pr: 3,
        pt: '25px',
        pb: '25px',
        position: 'relative',
      }}
    >
      {/* Left side: Circle with gradient and text */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box
          sx={{
            width: 57,
            height: 57,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(160, 212, 255, 1) 0%, rgba(185, 153, 244, 1) 100%)',
          }}
        />

        {/* Name and ID */}
        <Box>
          <Typography variant="h6" fontWeight={700} color="text.heading">
            {name}
          </Typography>
          <Typography
            sx={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '15.32px',
              lineHeight: '30.6px',
              letterSpacing: '0px',
              color: 'text.secondary',
            }}
          >
            {idText}
          </Typography>
        </Box>
      </Box>

      {/* Status */}
      {statusText && <Button
        variant="contained"
        color="contrasted"
        size="small"
        disableRipple
        sx={{
          width: 131,
          pointerEvents: 'none',
          '&::before': {
            content: '""',
            display: 'inline-block',
            width: 6,
            height: 6,
            borderRadius: '50%',
            bgcolor: 'currentColor',
            mr: 1,
          },
        }}
      >
        {statusText}
      </Button>}
    </Box>
  );
}
