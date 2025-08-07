import React from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Grid,
  Divider,
  Card,
  CardContent
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Delete as DeleteIcon,
  Restaurant as RestaurantIcon,
  LocalCafe as CoffeeIcon,
  Dinner as DinnerIcon,
  Fastfood as SnackIcon
} from '@mui/icons-material';
import { FoodEntry } from '../types';
import { calculateNutritionForServing, sumNutrition } from '../utils/nutritionCalculator';

interface DailyFoodLogProps {
  foodEntries: FoodEntry[];
  onDeleteEntry: (entryId: string) => void;
}

const DailyFoodLog: React.FC<DailyFoodLogProps> = ({ foodEntries, onDeleteEntry }) => {
  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
  
  const getMealIcon = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return <CoffeeIcon />;
      case 'lunch': return <RestaurantIcon />;
      case 'dinner': return <DinnerIcon />;
      case 'snack': return <SnackIcon />;
      default: return <RestaurantIcon />;
    }
  };

  const getMealEntries = (mealType: string) => {
    return foodEntries.filter(entry => entry.mealType === mealType);
  };

  const getMealNutrition = (mealType: string) => {
    const entries = getMealEntries(mealType);
    const nutritionValues = entries.map(entry => 
      calculateNutritionForServing(
        entry.foodItem.nutritionPer100g,
        entry.servingSize,
        entry.quantity
      )
    );
    return sumNutrition(nutritionValues);
  };

  const formatMealTitle = (mealType: string) => {
    return mealType.charAt(0).toUpperCase() + mealType.slice(1);
  };

  if (foodEntries.length === 0) {
    return (
      <Paper elevation={2} sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No food entries for today
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Start by searching for foods to add to your daily log!
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Typography variant="h5" component="h2" gutterBottom>
        Today's Food Log
      </Typography>

      {mealTypes.map((mealType) => {
        const mealEntries = getMealEntries(mealType);
        const mealNutrition = getMealNutrition(mealType);
        
        if (mealEntries.length === 0) return null;

        return (
          <Accordion key={mealType} defaultExpanded sx={{ mb: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                  {getMealIcon(mealType)}
                  <Typography variant="h6" sx={{ ml: 1 }}>
                    {formatMealTitle(mealType)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, ml: 'auto', mr: 2 }}>
                  <Chip 
                    label={`${mealNutrition.calories} cal`} 
                    color="primary" 
                    size="small" 
                  />
                  <Chip 
                    label={`${mealEntries.length} item${mealEntries.length > 1 ? 's' : ''}`} 
                    variant="outlined" 
                    size="small" 
                  />
                </Box>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Box>
                {/* Meal Summary Card */}
                <Card variant="outlined" sx={{ mb: 2, bgcolor: 'grey.50' }}>
                  <CardContent sx={{ pb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Meal Summary
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={3}>
                        <Typography variant="body2" color="text.secondary">Calories</Typography>
                        <Typography variant="h6" color="primary">
                          {mealNutrition.calories}
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="body2" color="text.secondary">Protein</Typography>
                        <Typography variant="h6">
                          {mealNutrition.protein}g
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="body2" color="text.secondary">Carbs</Typography>
                        <Typography variant="h6">
                          {mealNutrition.carbs}g
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="body2" color="text.secondary">Fat</Typography>
                        <Typography variant="h6">
                          {mealNutrition.fat}g
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Food Items List */}
                <List>
                  {mealEntries.map((entry, index) => {
                    const entryNutrition = calculateNutritionForServing(
                      entry.foodItem.nutritionPer100g,
                      entry.servingSize,
                      entry.quantity
                    );

                    return (
                      <Box key={entry.id}>
                        <ListItem>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="subtitle1">
                                  {entry.foodItem.name}
                                </Typography>
                                <Chip 
                                  label={entry.foodItem.category} 
                                  size="small" 
                                  variant="outlined"
                                />
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                  {entry.quantity} × {entry.servingSize.name} ({entry.servingSize.grams * entry.quantity}g)
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                  <Typography variant="caption">
                                    <strong>{entryNutrition.calories} cal</strong>
                                  </Typography>
                                  <Typography variant="caption">
                                    Protein: {entryNutrition.protein}g
                                  </Typography>
                                  <Typography variant="caption">
                                    Carbs: {entryNutrition.carbs}g
                                  </Typography>
                                  <Typography variant="caption">
                                    Fat: {entryNutrition.fat}g
                                  </Typography>
                                  <Typography variant="caption">
                                    Fiber: {entryNutrition.fiber}g
                                  </Typography>
                                </Box>
                              </Box>
                            }
                          />
                          <ListItemSecondaryAction>
                            <IconButton
                              edge="end"
                              aria-label="delete"
                              onClick={() => onDeleteEntry(entry.id)}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </ListItemSecondaryAction>
                        </ListItem>
                        {index < mealEntries.length - 1 && <Divider />}
                      </Box>
                    );
                  })}
                </List>
              </Box>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
};

export default DailyFoodLog;