import React from 'react';
import { Container, Typography } from '@mui/material';

const SurplusFood: React.FC = () => (
  <Container maxWidth="md" sx={{ py: 4 }}>
    <Typography variant="h4" gutterBottom>
      Surplus Food
    </Typography>
    <Typography>
      List and manage surplus food donations. (Placeholder page)
    </Typography>
  </Container>
);

export default SurplusFood;
