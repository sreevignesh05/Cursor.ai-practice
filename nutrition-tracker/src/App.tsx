import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Tabs,
  Tab,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  useMediaQuery
} from '@mui/material';
import {
  Add as AddIcon,
  Restaurant as RestaurantIcon,
  Analytics as AnalyticsIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import FoodSearch from './components/FoodSearch';
import NutritionDashboard from './components/NutritionDashboard';
import DailyFoodLog from './components/DailyFoodLog';
import { FoodEntry, UserProfile, DailyGoals } from './types';
import { calculateDailyNutrition, calculateDailyGoals, getTodayString } from './utils/nutritionCalculator';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`nutrition-tabpanel-${index}`}
      aria-labelledby={`nutrition-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const App: React.FC = () => {
  // Default user profile for demo purposes
  const defaultProfile: UserProfile = {
    id: 'user1',
    name: 'Demo User',
    age: 30,
    gender: 'female',
    height: 165, // cm
    weight: 65, // kg
    activityLevel: 'moderate',
    goal: 'maintain_weight',
    dailyGoals: {
      calories: 2000,
      protein: 125,
      carbs: 225,
      fat: 67,
      fiber: 28,
      sodium: 2300
    }
  };

  const [currentTab, setCurrentTab] = useState(0);
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>([]);
  const [userProfile] = useState<UserProfile>(defaultProfile);
  const [dailyGoals, setDailyGoals] = useState<DailyGoals>(defaultProfile.dailyGoals);
  const [isAddFoodDialogOpen, setIsAddFoodDialogOpen] = useState(false);
  
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  
  const theme = createTheme({
    palette: {
      mode: prefersDarkMode ? 'dark' : 'light',
      primary: {
        main: '#4CAF50',
      },
      secondary: {
        main: '#FF9800',
      },
    },
    typography: {
      h4: {
        fontWeight: 600,
      },
      h5: {
        fontWeight: 600,
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });

  // Load data from localStorage on app start
  useEffect(() => {
    const savedEntries = localStorage.getItem(`foodEntries-${getTodayString()}`);
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        timestamp: new Date(entry.timestamp)
      }));
      setFoodEntries(entries);
    }

    // Calculate daily goals based on profile
    const calculatedGoals = calculateDailyGoals(userProfile);
    setDailyGoals(calculatedGoals);
  }, [userProfile]);

  // Save food entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(`foodEntries-${getTodayString()}`, JSON.stringify(foodEntries));
  }, [foodEntries]);

  const handleAddFood = (foodEntry: FoodEntry) => {
    setFoodEntries(prev => [...prev, foodEntry]);
    setIsAddFoodDialogOpen(false);
  };

  const handleDeleteEntry = (entryId: string) => {
    setFoodEntries(prev => prev.filter(entry => entry.id !== entryId));
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const currentNutrition = calculateDailyNutrition(foodEntries);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        {/* App Bar */}
        <AppBar position="static" elevation={2}>
          <Toolbar>
            <RestaurantIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Nutrition Tracker
            </Typography>
            <Typography variant="body2" sx={{ ml: 2 }}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Navigation Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Container maxWidth="lg">
            <Tabs value={currentTab} onChange={handleTabChange} aria-label="nutrition tracker tabs">
              <Tab 
                icon={<AnalyticsIcon />} 
                label="Dashboard" 
                id="nutrition-tab-0"
                aria-controls="nutrition-tabpanel-0"
              />
              <Tab 
                icon={<RestaurantIcon />} 
                label="Food Log" 
                id="nutrition-tab-1"
                aria-controls="nutrition-tabpanel-1"
              />
            </Tabs>
          </Container>
        </Box>

        {/* Main Content */}
        <Container maxWidth="lg">
          <TabPanel value={currentTab} index={0}>
            <NutritionDashboard 
              currentNutrition={currentNutrition}
              dailyGoals={dailyGoals}
            />
          </TabPanel>

          <TabPanel value={currentTab} index={1}>
            <DailyFoodLog 
              foodEntries={foodEntries}
              onDeleteEntry={handleDeleteEntry}
            />
          </TabPanel>
        </Container>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          aria-label="add food"
          sx={{ 
            position: 'fixed', 
            bottom: 16, 
            right: 16,
            zIndex: 1000
          }}
          onClick={() => setIsAddFoodDialogOpen(true)}
        >
          <AddIcon />
        </Fab>

        {/* Add Food Dialog */}
        <Dialog 
          open={isAddFoodDialogOpen} 
          onClose={() => setIsAddFoodDialogOpen(false)}
          maxWidth="md"
          fullWidth
          fullScreen={useMediaQuery(theme.breakpoints.down('sm'))}
        >
          <DialogTitle sx={{ m: 0, p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6">Add Food</Typography>
            <IconButton
              aria-label="close"
              onClick={() => setIsAddFoodDialogOpen(false)}
              sx={{ color: 'grey.500' }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <FoodSearch onAddFood={handleAddFood} />
          </DialogContent>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default App;
