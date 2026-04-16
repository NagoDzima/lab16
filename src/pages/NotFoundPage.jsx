import { Typography, Box } from '@mui/material';

export default function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', mt: 5, color: 'error.main' }}>
      <Typography variant="h3">404</Typography>
      <Typography variant="h6">Сторінку не знайдено</Typography>
    </Box>
  );
}