import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  LinearProgress,
  Card,
  CardContent,
  Divider,
  Chip
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { NutritionInfo, DailyGoals } from '../types';
import { getProgressPercentage } from '../utils/nutritionCalculator';

interface NutritionDashboardProps {
  currentNutrition: NutritionInfo;
  dailyGoals: DailyGoals;
}

const NutritionDashboard: React.FC<NutritionDashboardProps> = ({
  currentNutrition,
  dailyGoals
}) => {
  const macroData = [
    { name: 'Protein', value: currentNutrition.protein * 4, color: '#8884d8' },
    { name: 'Carbs', value: currentNutrition.carbs * 4, color: '#82ca9d' },
    { name: 'Fat', value: currentNutrition.fat * 9, color: '#ffc658' },
  ];

  const micronutrientData = [
    { name: 'Vitamin C', current: currentNutrition.vitaminC, goal: 90, unit: 'mg' },
    { name: 'Vitamin A', current: currentNutrition.vitaminA, goal: 900, unit: 'mcg' },
    { name: 'Vitamin D', current: currentNutrition.vitaminD, goal: 15, unit: 'mcg' },
    { name: 'Iron', current: currentNutrition.iron, goal: 18, unit: 'mg' },
    { name: 'Calcium', current: currentNutrition.calcium, goal: 1000, unit: 'mg' },
    { name: 'Potassium', current: currentNutrition.potassium, goal: 3500, unit: 'mg' },
    { name: 'Magnesium', current: currentNutrition.magnesium, goal: 400, unit: 'mg' },
    { name: 'Zinc', current: currentNutrition.zinc, goal: 11, unit: 'mg' },
  ];

  const getProgressColor = (percentage: number) => {
    if (percentage < 50) return 'error';
    if (percentage < 80) return 'warning';
    return 'success';
  };

  const MacroCard = ({ title, current, goal, unit }: { 
    title: string, current: number, goal: number, unit: string 
  }) => {
    const percentage = getProgressPercentage(current, goal);
    return (
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" component="div" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h4" component="div" color="primary">
            {current}{unit}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Goal: {goal}{unit}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={Math.min(percentage, 100)}
            color={getProgressColor(percentage)}
            sx={{ height: 8, borderRadius: 4, mt: 1 }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
            {percentage}% of goal
          </Typography>
        </CardContent>
      </Card>
    );
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Today's Nutrition
      </Typography>

      {/* Calories Section */}
      <Paper elevation={3} sx={{ p: 3, mb: 3, bgcolor: 'primary.main', color: 'white' }}>
        <Grid container alignItems="center" spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="h3" component="div">
              {currentNutrition.calories}
            </Typography>
            <Typography variant="h6">
              Calories Consumed
            </Typography>
            <Typography variant="body1">
              Goal: {dailyGoals.calories} cal
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <LinearProgress
              variant="determinate"
              value={Math.min(getProgressPercentage(currentNutrition.calories, dailyGoals.calories), 100)}
              sx={{ 
                height: 12, 
                borderRadius: 6,
                bgcolor: 'rgba(255,255,255,0.3)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: 'white'
                }
              }}
            />
            <Typography variant="body2" sx={{ mt: 1 }}>
              {dailyGoals.calories - currentNutrition.calories > 0 
                ? `${dailyGoals.calories - currentNutrition.calories} calories remaining`
                : `${currentNutrition.calories - dailyGoals.calories} calories over goal`
              }
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Macronutrients */}
      <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
        Macronutrients
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <MacroCard title="Protein" current={currentNutrition.protein} goal={dailyGoals.protein} unit="g" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <MacroCard title="Carbohydrates" current={currentNutrition.carbs} goal={dailyGoals.carbs} unit="g" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <MacroCard title="Fat" current={currentNutrition.fat} goal={dailyGoals.fat} unit="g" />
        </Grid>
      </Grid>

      {/* Macro Distribution Chart */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Calorie Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} cal`, 'Calories']} />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Additional Nutrients
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Fiber</Typography>
                <Typography variant="h6">{currentNutrition.fiber}g</Typography>
                <Typography variant="caption">Goal: {dailyGoals.fiber}g</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Sugar</Typography>
                <Typography variant="h6">{currentNutrition.sugar}g</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Sodium</Typography>
                <Typography variant="h6">{currentNutrition.sodium}mg</Typography>
                <Typography variant="caption">Limit: {dailyGoals.sodium}mg</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Potassium</Typography>
                <Typography variant="h6">{currentNutrition.potassium}mg</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Micronutrients */}
      <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
        Vitamins & Minerals
      </Typography>
      
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={micronutrientData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip formatter={(value, name) => [
              `${value} ${micronutrientData.find(d => d.name === name)?.unit}`,
              name === 'current' ? 'Current' : 'Goal'
            ]} />
            <Legend />
            <Bar dataKey="current" fill="#8884d8" name="Current" />
            <Bar dataKey="goal" fill="#82ca9d" name="Recommended" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* Detailed Micronutrients Grid */}
      <Grid container spacing={2}>
        {micronutrientData.map((nutrient) => {
          const percentage = getProgressPercentage(nutrient.current, nutrient.goal);
          return (
            <Grid item xs={12} sm={6} md={3} key={nutrient.name}>
              <Card variant="outlined">
                <CardContent sx={{ pb: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {nutrient.name}
                  </Typography>
                  <Typography variant="h6" color="primary">
                    {nutrient.current}{nutrient.unit}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Goal: {nutrient.goal}{nutrient.unit}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(percentage, 100)}
                    color={getProgressColor(percentage)}
                    sx={{ mt: 1, height: 4, borderRadius: 2 }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                    <Typography variant="caption">
                      {percentage}%
                    </Typography>
                    {percentage >= 100 && (
                      <Chip label="Goal Met" size="small" color="success" />
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default NutritionDashboard;