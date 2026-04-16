import { Box, CssBaseline, Toolbar } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import AppRoutes from './Routes';

export default function App() {
  return (
    <BrowserRouter>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <Header />
        <Sidebar />
        
        <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: '#f4f6f8', minHeight: '100vh' }}>
          <Toolbar />
          <AppRoutes />
        </Box>
      </Box>
    </BrowserRouter>
  );
}