import React from 'react';
import { Container, Typography } from '@mui/material';

const Donations: React.FC = () => (
  <Container maxWidth="md" sx={{ py: 4 }}>
    <Typography variant="h4" gutterBottom>
      My Donations
    </Typography>
    <Typography>
      View and manage your donations. (Placeholder page)
    </Typography>
  </Container>
);

export default Donations;
