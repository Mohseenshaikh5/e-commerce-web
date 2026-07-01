import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Button,
  Stack,
  Rating,
  Box,
  Badge,
  useTheme,
  Tooltip
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCartOutlined as AddCartIcon,
  VisibilityOutlined as ViewDetailIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';

export default function 
      ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const navigate = useNavigate();
  const theme = useTheme();

  const isWishlisted = wishlist.includes(product.id);

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    addToCart(product, 1, product.colors?.[0] || null, product.sizes?.[0] || null);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer',
        '&:hover .product-actions': {
          opacity: 1,
          transform: 'translateY(0)',
        },
        '&:hover .product-image': {
          transform: 'scale(1.08)',
        }
      }}
      onClick={handleCardClick}
    >
      {/* Product Image and Overlay Actions */}
      <Box sx={{ position: 'relative', overflow: 'hidden', pt: '100%', bgcolor: 'background.neutral' }}>
        <CardMedia
          className="product-image"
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
            transition: 'transform 0.5s ease',
          }}
        />

        {/* Stock Out Indicator */}
        {!product.inStock && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              bgcolor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(4px)',
              color: '#ffffff',
              px: 1.5,
              py: 0.5,
              borderRadius: 4,
              fontSize: '0.75rem',
              fontWeight: 700,
              zIndex: 2,
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            OUT OF STOCK
          </Box>
        )}

        {/* Top Right Wishlist Action */}
        <Box sx={{ position: 'absolute', top: 8, right: 8, zIndex: 3 }}>
          <Tooltip title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}>
            <IconButton
              onClick={handleWishlistClick}
              sx={{
                bgcolor: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                '&:hover': {
                  bgcolor: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 1)' : 'rgba(15, 23, 42, 1)',
                  transform: 'scale(1.1)',
                },
                transition: 'all 0.2s ease',
                color: isWishlisted ? 'error.main' : 'text.secondary'
              }}
              size="small"
            >
              {isWishlisted ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Quick View / Hover actions panel */}
        <Stack
          direction="row"
          spacing={1}
          className="product-actions"
          sx={{
            position: 'absolute',
            bottom: 12,
            left: 0,
            right: 0,
            justifyContent: 'center',
            opacity: 0,
            transform: 'translateY(10px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            zIndex: 3,
            px: 2
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCartIcon />}
            disabled={!product.inStock}
            onClick={handleAddToCartClick}
            sx={{
              flexGrow: 1,
              borderRadius: 8,
              py: 1,
              fontSize: '0.8rem',
              fontWeight: 700,
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            }}
          >
            Add to Cart
          </Button>
          <IconButton
            variant="contained"
            onClick={handleCardClick}
            sx={{
              bgcolor: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(15, 23, 42, 0.85)',
              color: 'text.primary',
              backdropFilter: 'blur(4px)',
              borderRadius: 2,
              '&:hover': {
                bgcolor: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 1)' : 'rgba(15, 23, 42, 1)',
              }
            }}
          >
            <ViewDetailIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1, mb: 0.5, fontSize: '0.65rem' }}
        >
          {product.category.replace('-', ' & ')}
        </Typography>
        <Typography
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 700,
            fontSize: '1rem',
            lineHeight: 1.3,
            mb: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            height: '2.6em',
            '&:hover': { color: 'primary.main' }
          }}
        >
          {product.name}
        </Typography>

        {/* Rating and Price */}
        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 1.5, mt: 'auto' }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            ({product.reviewsCount})
          </Typography>
        </Stack>
        
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
            ${product.price.toFixed(2)}
          </Typography>
          {!product.inStock && (
            <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 600 }}>
              Unavailable
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
