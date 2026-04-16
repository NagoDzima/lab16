import { Typography, Box, Paper } from '@mui/material';

export default function ContactPage() {
  return (
    <Box component={Paper} sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Технічна підтримка</Typography>
      <Typography>Зв'язок: kn24-d.duzhii@nubip.edu.ua</Typography>
    </Box>
  );
}