import React from 'react';
import { Container, Typography } from '@mui/material';

const Home: React.FC = () => (
  <Container maxWidth="md" sx={{ py: 4 }}>
    <Typography variant="h3" gutterBottom>
      Welcome to the Food Security Aid Finder
    </Typography>
    <Typography variant="body1">
      Find local food banks, donate surplus food, and view community reviews.
    </Typography>
  </Container>
);

export default Home;
