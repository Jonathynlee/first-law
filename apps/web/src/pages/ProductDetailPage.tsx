import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import { Product } from '@first-law/types';
import ProductModelViewer from '../r3f/ProductModelViewer';
import { useCart } from '../state/cart';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/products/${slug}`).then(r => r.json()).then(setProduct);
  }, [slug]);

  const price = useMemo(() => product ? `$${(product.priceCents / 100).toFixed(2)}` : '', [product]);

  if (!product) return null;
  return (
    <Box>
      <Typography variant="h4" gutterBottom>{product.name}</Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>{price}</Typography>
      <Typography variant="body1" gutterBottom>{product.description}</Typography>
      {product.glbModel && (
        <Box sx={{ height: 360, my: 3 }}>
          <ProductModelViewer glbUrl={product.glbModel} />
        </Box>
      )}
      <Button variant="contained" onClick={() => addToCart(product.id, 1)}>Add to Cart</Button>
    </Box>
  );
}

