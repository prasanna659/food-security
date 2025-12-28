import React, { useEffect, useState } from 'react';
import { Grid, Container, Typography, CircularProgress, Alert } from '@mui/material';
import FoodBankCard from '../components/FoodBankCard';
import { FoodBank } from '../types/FoodBank';
import foodBankService from '../services/foodBankService';
import { useNavigate } from 'react-router-dom';

const FoodBanks: React.FC = () => {
  const [foodBanks, setFoodBanks] = useState<FoodBank[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    foodBankService
      .getFoodBanks()
      .then((data) => {
        if (!mounted) return;
        setFoodBanks(data || []);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || 'Failed to load food banks');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const handleView = (id: number) => {
    navigate(`/food-banks/${id}`);
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 3 }}>
        Food Banks
      </Typography>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {foodBanks.map((fb) => (
          <Grid item key={fb.id} xs={12} sm={6} md={4}>
            <FoodBankCard foodBank={fb} onView={handleView} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default FoodBanks;
