import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Container sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>
        404 — Not Found
      </Typography>
      <Typography sx={{ mb: 3 }}>The page you requested could not be found.</Typography>
      <Button variant="contained" onClick={() => navigate('/')}>Go Home</Button>
    </Container>
  );
};

export default NotFound;
