import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h2" gutterBottom>Momentum, Bottled.</Typography>
      <Typography variant="h6" gutterBottom>Premium liquid pre-workout engineered around inertia and motion.</Typography>
      <Button component={Link} to="/products" variant="contained" color="primary" sx={{ mt: 3 }}>Shop Now</Button>
    </Box>
  );
}

