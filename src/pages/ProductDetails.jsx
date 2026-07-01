import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  Rating,
  Button,
  IconButton,
  Stack,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  TextField,
  Card,
  CardContent,
  Avatar,
  Alert,
  Tabs,
  Tab,
  useTheme,
  alpha,
  Tooltip
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCartOutlined as CartIcon,
  Check as CheckIcon,
  ArrowBack as BackIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  
  const {
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    addProductReview
  } = useShop();

  const product = products.find((p) => p.id === Number(id));

  // State
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [tabValue, setTabValue] = useState(0);

  // Review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Initialize selection when product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      } else {
        setSelectedColor(null);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize(null);
      }
      setQuantity(1);
      setReviewSuccess(false);
      window.scrollTo(0, 0);
    }
  }, [product, id]);

  if (!product) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Product Not Found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          The product you are trying to view does not exist or has been removed.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/products')}>
          Back to Shop
        </Button>
      </Container>
    );
  }

  // Related products: same category, excluding current product
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewAuthor && reviewComment) {
      addProductReview(product.id, {
        author: reviewAuthor,
        rating: reviewRating,
        comment: reviewComment
      });
      setReviewAuthor('');
      setReviewComment('');
      setReviewRating(5);
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 5000);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Back Button */}
      <Button
        startIcon={<BackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 4, color: 'text.secondary', fontWeight: 600 }}
      >
        Go Back
      </Button>

      {/* Main product presentation */}
      <Grid container spacing={6} sx={{ mb: 8 }}>
        {/* Left Column: Image Gallery */}
        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'sticky', top: 100 }}>
            {/* Main view frame */}
            <Box
              sx={{
                width: '100%',
                borderRadius: 4,
                overflow: 'hidden',
                bgcolor: 'background.neutral',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
                mb: 2,
                position: 'relative',
                pt: '100%' // 1:1 Aspect ratio
              }}
            >
              <Box
                component="img"
                src={selectedImage}
                alt={product.name}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </Box>

            {/* Thumbnail Carousel */}
            {product.images && product.images.length > 1 && (
              <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 1 }}>
                {product.images.map((img, idx) => (
                  <Box
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: '2px solid',
                      borderColor: selectedImage === img ? 'primary.main' : 'divider',
                      opacity: selectedImage === img ? 1 : 0.7,
                      transition: 'all 0.2s ease',
                      flexShrink: 0,
                      bgcolor: 'background.neutral'
                    }}
                  >
                    <Box component="img" src={img} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                ))}
              </Stack>
            )}
          </Box>
        </Grid>

        {/* Right Column: Configurations */}
        <Grid item xs={12} md={6}>
          <Box>
            {/* Category tag & stock state */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
              <Typography
                variant="caption"
                color="primary.main"
                sx={{ textTransform: 'uppercase', fontWeight: 800, letterSpacing: 1.5 }}
              >
                {product.category.replace('-', ' & ')}
              </Typography>
              <Box
                sx={{
                  bgcolor: product.inStock ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.error.main, 0.1),
                  color: product.inStock ? 'success.main' : 'error.main',
                  px: 1.8,
                  py: 0.6,
                  borderRadius: 4,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  border: '1px solid',
                  borderColor: product.inStock ? 'success.light' : 'error.light'
                }}
              >
                {product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
              </Box>
            </Stack>

            {/* Title */}
            <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1.5, lineHeight: 1.2 }}>
              {product.name}
            </Typography>

            {/* Rating summary */}
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
              <Rating value={product.rating} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {product.rating} / 5.0 ({product.reviewsCount} verified reviews)
              </Typography>
            </Stack>

            {/* Price */}
            <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', mb: 3 }}>
              ${product.price.toFixed(2)}
            </Typography>

            <Divider sx={{ mb: 3 }} />

            {/* Brief Description */}
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, mb: 4 }}>
              {product.description}
            </Typography>

            {/* Color Option Selector */}
            {product.colors && product.colors.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Color: <strong>{selectedColor?.name}</strong>
                </Typography>
                <Stack direction="row" spacing={1.5}>
                  {product.colors.map((color) => {
                    const active = selectedColor?.hex === color.hex;
                    return (
                      <Tooltip key={color.hex} title={color.name}>
                        <IconButton
                          onClick={() => setSelectedColor(color)}
                          sx={{
                            width: 32,
                            height: 32,
                            bgcolor: color.hex,
                            border: active ? `2px solid ${theme.palette.primary.main}` : '1px solid',
                            borderColor: 'divider',
                            transform: active ? 'scale(1.15)' : 'scale(1)',
                            '&:hover': {
                              bgcolor: color.hex,
                              boxShadow: '0 0 0 2px rgba(99, 102, 241, 0.4)'
                            },
                            p: 0,
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {active && (
                            <CheckIcon
                              sx={{
                                color: color.hex === '#f8fafc' || color.hex === '#cbd5e1' ? '#0f172a' : '#ffffff',
                                fontSize: 16
                              }}
                            />
                          )}
                        </IconButton>
                      </Tooltip>
                    );
                  })}
                </Stack>
              </Box>
            )}

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Size: <strong>{selectedSize}</strong>
                </Typography>
                <Stack direction="row" spacing={1.5}>
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <Button
                        key={size}
                        variant={active ? 'contained' : 'outlined'}
                        color={active ? 'primary' : 'inherit'}
                        onClick={() => setSelectedSize(size)}
                        sx={{
                          minWidth: 48,
                          height: 40,
                          borderRadius: 2,
                          fontWeight: 700,
                          border: active ? 'none' : '1px solid',
                          borderColor: 'divider',
                          bgcolor: active ? 'primary.main' : 'transparent',
                          color: active ? 'primary.contrastText' : 'text.primary',
                        }}
                      >
                        {size}
                      </Button>
                    );
                  })}
                </Stack>
              </Box>
            )}

            {/* Add to Cart Controller Row */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ mb: 5 }}>
              {/* Quantity Incrementor */}
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 24,
                  px: 1,
                  py: 0.5,
                  alignSelf: 'flex-start',
                  bgcolor: 'background.paper'
                }}
              >
                <IconButton
                  size="small"
                  disabled={quantity <= 1 || !product.inStock}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  <RemoveIcon />
                </IconButton>
                <Typography variant="body1" sx={{ mx: 2.5, fontWeight: 700 }}>
                  {quantity}
                </Typography>
                <IconButton
                  size="small"
                  disabled={!product.inStock}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <AddIcon />
                </IconButton>
              </Stack>

              {/* Add Cart Button */}
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<CartIcon />}
                disabled={!product.inStock}
                onClick={handleAddToCart}
                sx={{ flexGrow: 1, py: 1.5, fontSize: '1rem', borderRadius: 24 }}
              >
                Add to Shopping Cart
              </Button>

              {/* Wishlist Button */}
              <IconButton
                onClick={() => toggleWishlist(product.id)}
                color={isWishlisted ? 'error' : 'default'}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '50%',
                  width: 52,
                  height: 52,
                  bgcolor: 'background.paper',
                  '&:hover': {
                    bgcolor: 'background.neutral'
                  }
                }}
              >
                {isWishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
            </Stack>

            <Divider sx={{ mb: 4 }} />

            {/* Bullet points features list */}
            {product.features && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, fontFamily: 'Outfit' }}>
                  Product Highlights
                </Typography>
                <ul style={{ margin: 0, paddingLeft: 20, color: theme.palette.text.secondary }}>
                  {product.features.map((feat, idx) => (
                    <li key={idx} style={{ marginBottom: 8, lineHeight: 1.5 }}>
                      <Typography variant="body2">{feat}</Typography>
                    </li>
                  ))}
                </ul>
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>

      {/* Tabs section: Specifications vs Reviews */}
      <Box sx={{ mb: 8 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={(e, val) => setTabValue(val)}
            aria-label="product sheets tabs"
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab label="Specifications" sx={{ fontWeight: 700, fontSize: '0.95rem' }} />
            <Tab label={`Reviews (${product.reviews ? product.reviews.length : 0})`} sx={{ fontWeight: 700, fontSize: '0.95rem' }} />
          </Tabs>
        </Box>

        {/* 1. Specifications Tab */}
        {tabValue === 0 && (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3, maxWidth: 640 }}>
            <Table aria-label="specification details table">
              <TableBody>
                {Object.entries(product.specs || {}).map(([key, val], idx) => (
                  <TableRow
                    key={key}
                    sx={{
                      bgcolor: idx % 2 === 0 ? 'background.neutral' : 'transparent'
                    }}
                  >
                    <TableCell component="th" scope="row" sx={{ fontWeight: 700, width: '40%', py: 2 }}>
                      {key}
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>{val}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* 2. Reviews Tab */}
        {tabValue === 1 && (
          <Grid container spacing={6}>
            {/* Reviews List Column */}
            <Grid item xs={12} md={7}>
              {(!product.reviews || product.reviews.length === 0) ? (
                <Alert severity="info" sx={{ borderRadius: 3 }}>
                  No reviews posted yet. Be the first to review this product!
                </Alert>
              ) : (
                <Stack spacing={3}>
                  {product.reviews.map((rev) => (
                    <Card key={rev.id} variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent sx={{ p: 3 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                          <Avatar sx={{ bgcolor: 'primary.light', fontWeight: 700 }}>
                            {rev.author.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                              {rev.author}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {rev.date}
                            </Typography>
                          </Box>
                          <Rating
                            value={rev.rating}
                            readOnly
                            size="small"
                            sx={{ ml: 'auto' }}
                          />
                        </Stack>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {rev.comment}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              )}
            </Grid>

            {/* Add Review Form Column */}
            <Grid item xs={12} md={5}>
              <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1 }}>
                  Write a Customer Review
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Share your experience with this product to help other buyers.
                </Typography>

                {reviewSuccess && (
                  <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                    Review submitted successfully! Thank you.
                  </Alert>
                )}

                <Box component="form" onSubmit={handleReviewSubmit}>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      Your Rating:
                    </Typography>
                    <Rating
                      name="simple-controlled"
                      value={reviewRating}
                      onChange={(event, newValue) => {
                        setReviewRating(newValue);
                      }}
                      size="large"
                    />
                  </Box>

                  <TextField
                    label="Your Name"
                    variant="outlined"
                    fullWidth
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    sx={{ mb: 3 }}
                  />

                  <TextField
                    label="Write your review comments"
                    variant="outlined"
                    multiline
                    rows={4}
                    fullWidth
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    sx={{ mb: 3 }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ py: 1.2 }}
                  >
                    Submit Review
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Box>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 6 }}>
          <Typography variant="h4" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4 }}>
            Related Products
          </Typography>
          <Grid container spacing={3}>
            {relatedProducts.map((p) => (
              <Grid item xs={12} sm={4} key={p.id}>
                <ProductCard product={p} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}
