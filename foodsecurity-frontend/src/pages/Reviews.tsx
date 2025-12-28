import React from 'react';
import { Container, Typography } from '@mui/material';

const Reviews: React.FC = () => (
  <Container maxWidth="md" sx={{ py: 4 }}>
    <Typography variant="h4" gutterBottom>
      Reviews
    </Typography>
    <Typography>
      Community feedback and ratings. (Placeholder page)
    </Typography>
  </Container>
);

export default Reviews;
