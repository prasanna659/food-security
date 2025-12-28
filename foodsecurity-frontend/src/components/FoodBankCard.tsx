import React from 'react';
import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';
import { FoodBank } from '../types/FoodBank';

interface Props {
  foodBank: FoodBank;
  onView?: (id: number) => void;
}

const FoodBankCard: React.FC<Props> = ({ foodBank, onView }) => {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {foodBank.name}
        </Typography>
        {foodBank.address && (
          <Typography variant="body2" color="text.secondary">
            {foodBank.address}
          </Typography>
        )}
        {foodBank.city && (
          <Typography variant="body2" color="text.secondary">
            {foodBank.city}
          </Typography>
        )}
        {foodBank.description && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            {foodBank.description}
          </Typography>
        )}
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onView && onView(foodBank.id)}>
          View
        </Button>
      </CardActions>
    </Card>
  );
};

export default FoodBankCard;
