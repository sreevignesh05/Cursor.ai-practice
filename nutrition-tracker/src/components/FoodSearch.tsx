import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Paper,
  Typography,
  Chip,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material';
import { Search as SearchIcon, Add as AddIcon } from '@mui/icons-material';
import { FoodItem, ServingSize, FoodEntry } from '../types';
import { searchFoods, getAllCategories } from '../data/foodDatabase';
import { calculateNutritionForServing } from '../utils/nutritionCalculator';

interface FoodSearchProps {
  onAddFood: (foodEntry: FoodEntry) => void;
}

const FoodSearch: React.FC<FoodSearchProps> = ({ onAddFood }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<FoodItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedServingSize, setSelectedServingSize] = useState<ServingSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = getAllCategories();

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchFoods(searchQuery);
      const filteredResults = selectedCategory 
        ? results.filter(food => food.category === selectedCategory)
        : results;
      setSearchResults(filteredResults.slice(0, 20)); // Limit to 20 results
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, selectedCategory]);

  const handleFoodSelect = (food: FoodItem) => {
    setSelectedFood(food);
    setSelectedServingSize(food.commonServingSizes[0] || null);
    setQuantity(1);
    setIsDialogOpen(true);
  };

  const handleAddFood = () => {
    if (selectedFood && selectedServingSize) {
      const foodEntry: FoodEntry = {
        id: `${selectedFood.id}-${Date.now()}`,
        foodItem: selectedFood,
        servingSize: selectedServingSize,
        quantity,
        timestamp: new Date(),
        mealType
      };
      
      onAddFood(foodEntry);
      setIsDialogOpen(false);
      setSearchQuery('');
      setSelectedFood(null);
    }
  };

  const nutrition = selectedFood && selectedServingSize 
    ? calculateNutritionForServing(selectedFood.nutritionPer100g, selectedServingSize, quantity)
    : null;

  return (
    <Box>
      {/* Search Input */}
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          placeholder="Search for foods..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 1 }}
        />
        
        {/* Category Filter */}
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            label="Category"
          >
            <MenuItem value="">All Categories</MenuItem>
            {categories.map(category => (
              <MenuItem key={category} value={category}>{category}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Paper elevation={2} sx={{ maxHeight: 400, overflow: 'auto' }}>
          <List>
            {searchResults.map((food) => (
              <ListItem key={food.id} disablePadding>
                <ListItemButton onClick={() => handleFoodSelect(food)}>
                  <ListItemText
                    primary={food.name}
                    secondary={
                      <Box>
                        <Chip 
                          label={food.category} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                          sx={{ mr: 1, mb: 0.5 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {food.nutritionPer100g.calories} cal per 100g
                        </Typography>
                      </Box>
                    }
                  />
                  <AddIcon color="primary" />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      {/* Add Food Dialog */}
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add {selectedFood?.name}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Meal Type</InputLabel>
                <Select
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value as any)}
                  label="Meal Type"
                >
                  <MenuItem value="breakfast">Breakfast</MenuItem>
                  <MenuItem value="lunch">Lunch</MenuItem>
                  <MenuItem value="dinner">Dinner</MenuItem>
                  <MenuItem value="snack">Snack</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Serving Size</InputLabel>
                <Select
                  value={selectedServingSize?.name || ''}
                  onChange={(e) => {
                    const serving = selectedFood?.commonServingSizes.find(s => s.name === e.target.value);
                    setSelectedServingSize(serving || null);
                  }}
                  label="Serving Size"
                >
                  {selectedFood?.commonServingSizes.map((serving) => (
                    <MenuItem key={serving.name} value={serving.name}>
                      {serving.name} ({serving.grams}g)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(0.1, parseFloat(e.target.value) || 0))}
                inputProps={{ min: 0.1, step: 0.1 }}
              />
            </Grid>
            
            {nutrition && (
              <Grid item xs={12}>
                <Paper elevation={1} sx={{ p: 2, bgcolor: 'grey.50' }}>
                  <Typography variant="h6" gutterBottom>Nutrition Summary</Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Calories:</strong> {nutrition.calories}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Protein:</strong> {nutrition.protein}g
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Carbs:</strong> {nutrition.carbs}g
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Fat:</strong> {nutrition.fat}g
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Fiber:</strong> {nutrition.fiber}g
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        <strong>Sodium:</strong> {nutrition.sodium}mg
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleAddFood} 
            variant="contained"
            disabled={!selectedServingSize}
          >
            Add Food
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FoodSearch;