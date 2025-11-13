import { Box, Button, List, ListItem, ListItemText, Typography } from '@mui/material';
import { useCart } from '../state/cart';
import { useMemo } from 'react';

export default function CartPage() {
  const { items, removeFromCart, totalCents, checkout } = useCart();
  const total = useMemo(() => `$${(totalCents / 100).toFixed(2)}`,[totalCents]);
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Cart</Typography>
      <List>
        {items.map(i => (
          <ListItem key={i.product.id} secondaryAction={<Button onClick={() => removeFromCart(i.product.id)}>Remove</Button>}>
            <ListItemText primary={`${i.product.name} x ${i.quantity}`} secondary={`$${((i.product.priceCents * i.quantity)/100).toFixed(2)}`} />
          </ListItem>
        ))}
      </List>
      <Typography variant="h6" sx={{ my: 2 }}>Total: {total}</Typography>
      <Button variant="contained" onClick={checkout} disabled={!items.length}>Checkout</Button>
    </Box>
  );
}

