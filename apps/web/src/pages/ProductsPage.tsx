import { useEffect, useState } from 'react';
import { Box, Card, CardActionArea, CardContent, CardMedia, Grid, Switch, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { Product } from '@first-law/types';
import ProductModelViewer from '../r3f/ProductModelViewer';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [show3D, setShow3D] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts);
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Products</Typography>
      <Grid container spacing={3}>
        {products.map(p => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card>
              <CardActionArea component={Link} to={`/products/${p.slug}`}>
                {p.imageUrl && !show3D[p.id] && (
                  <CardMedia component="img" height="200" image={p.imageUrl} alt={p.name} />
                )}
              </CardActionArea>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography>${(p.priceCents / 100).toFixed(2)}</Typography>
                </Box>
                {p.glbModel && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="caption">Toggle 3D</Typography>
                    <Switch checked={!!show3D[p.id]} onChange={(e) => setShow3D(s => ({ ...s, [p.id]: e.target.checked }))} />
                    {show3D[p.id] && (
                      <Box sx={{ height: 240 }}>
                        <ProductModelViewer glbUrl={p.glbModel} />
                      </Box>
                    )}
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

