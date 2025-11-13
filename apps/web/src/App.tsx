import { useMemo } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { AppBar, Box, Container, IconButton, Toolbar, Typography } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import AboutPage from './pages/AboutPage';
import FaqPage from './pages/FaqPage';
import PoliciesPage from './pages/PoliciesPage';

export default function App() {
  const nav = useMemo(() => (
    <AppBar position="sticky" color="transparent" sx={{ backdropFilter: 'blur(6px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>First Law</Link>
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Link to="/products" style={{ textDecoration: 'none', color: 'inherit' }}>Products</Link>
          <Link to="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About</Link>
          <Link to="/faq" style={{ textDecoration: 'none', color: 'inherit' }}>FAQ</Link>
          <Link to="/policies" style={{ textDecoration: 'none', color: 'inherit' }}>Policies</Link>
          <IconButton color="inherit" component={Link} to="/cart" aria-label="cart">
            <ShoppingCartIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  ), []);

  return (
    <Box>
      {nav}
      <Container sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

