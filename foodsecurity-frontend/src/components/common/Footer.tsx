import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer: React.FC = () => (
  <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: 'background.paper' }}>
    <Typography variant="body2">© {new Date().getFullYear()} Food Security Aid Finder</Typography>
  </Box>
);

export default Footer;
