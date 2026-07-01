import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Button,
  Paper,
  Stack,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Favorite as HeartIcon,
  ShoppingCartOutlined as CartIcon,
  DeleteOutlined as RemoveIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';

export default function Wishlist() {
  const { wishlist, products, toggleWishlist, addToCart } = useShop();
  const navigate = useNavigate();

  // Get products that match the IDs in wishlist
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAddToCart = (product) => {
    addToCart(product, 1, product.colors?.[0] || null, product.sizes?.[0] || null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1 }}>
          Your Wishlist
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Keep track of drops you love. Add them to your cart when ready.
        </Typography>
      </Box>

      {wishlistedProducts.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 8,
            textAlign: 'center',
            border: '1px dashed',
            borderColor: 'divider',
            borderRadius: 4,
            bgcolor: 'background.neutral',
            mt: 2
          }}
        >
          <HeartIcon sx={{ fontSize: 72, color: 'text.disabled', mb: 2, opacity: 0.3 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
            Wishlist is Empty
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 360, mx: 'auto' }}>
            You haven't saved any items yet. Explore our premium catalog to add items to your wishlist.
          </Typography>
          <Button variant="contained" onClick={() => navigate('/products')}>
            Browse Products
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3.5}>
          {wishlistedProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  '&:hover .wishlist-image': {
                    transform: 'scale(1.05)',
                  }
                }}
              >
                {/* Image Section */}
                <Box
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    pt: '80%',
                    bgcolor: 'background.neutral',
                    cursor: 'pointer'
                  }}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  <CardMedia
                    className="wishlist-image"
                    component="img"
                    image={product.image}
                    alt={product.name}
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                  <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                    <Tooltip title="Remove from Wishlist">
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        sx={{
                          bgcolor: 'background.paper',
                          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                          color: 'error.main',
                          '&:hover': {
                            bgcolor: 'background.neutral',
                          }
                        }}
                        size="small"
                      >
                        <RemoveIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>

                {/* Card Info Content */}
                <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ textTransform: 'uppercase', fontWeight: 700, mb: 0.5, fontSize: '0.65rem' }}
                  >
                    {product.category}
                  </Typography>
                  <Typography
                    variant="h6"
                    component="h3"
                    onClick={() => navigate(`/products/${product.id}`)}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      lineHeight: 1.3,
                      mb: 1,
                      cursor: 'pointer',
                      height: '2.6em',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      '&:hover': { color: 'primary.main' }
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mb: 2.5, mt: 'auto' }}>
                    ${product.price.toFixed(2)}
                  </Typography>

                  <Stack direction="row" spacing={1.5}>
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<CartIcon />}
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      fullWidth
                      sx={{ borderRadius: 6, py: 1 }}
                    >
                      Add to Cart
                    </Button>
                    <Button
                      variant="outlined"
                      color="inherit"
                      onClick={() => navigate(`/products/${product.id}`)}
                      fullWidth
                      sx={{ borderRadius: 6, py: 1 }}
                    >
                      Details
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
