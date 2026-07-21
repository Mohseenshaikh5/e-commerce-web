import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Slider,
  Rating,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  Button,
  IconButton,
  Chip,
  Paper,
  Drawer,
  useTheme,
  alpha,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText
} from '@mui/material';
import {
  GridView as GridIcon,
  FormatListBulleted as ListIcon,
  FilterList as FilterIcon,
  RestartAlt as ResetIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCartOutlined as AddCartIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const {
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    ratingFilter,
    setRatingFilter,
    sortBy,
    setSortBy,
    resetFilters
  } = useShop();

  const theme = useTheme();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available categories for sidebar
  const categoriesList = [
    { id: 'all', name: 'All Products' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'home-office', name: 'Home & Office' },
    { id: 'books', name: 'Home & Books' }


  ];

  // Filtering products logic
  const filteredProducts = products
    .filter((product) => {
      // Category Match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Search Query Match
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc) return false;
      }
      // Price Match
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }
      // Rating Match
      if (product.rating < ratingFilter) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low-high') return a.price - b.price;
      if (sortBy === 'price-high-low') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'featured') {
        // featured (isFeatured: true first)
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
      return 0;
    });

  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  const handleRatingSelect = (rating) => {
    setRatingFilter(ratingFilter === rating ? 0 : rating);
  };

  const activeFiltersCount = () => {
    let count = 0;
    if (selectedCategory !== 'all') count++;
    if (searchQuery) count++;
    if (priceRange[0] > 0 || priceRange[1] < 1000) count++;
    if (ratingFilter > 0) count++;
    return count;
  };

  const FilterControls = () => (
    <Stack spacing={4}>
      {/* Category List */}
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, fontFamily: 'Outfit' }}>
          Categories
        </Typography>
        <List disablePadding>
          {categoriesList.map((cat) => (
            <ListItem disablePadding key={cat.id} sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                sx={{
                  borderRadius: 1,
                  py: 1,
                  '&.Mui-selected': {
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    color: 'primary.main',
                    fontWeight: 700,
                    '&:hover': {
                      bgcolor: alpha(theme.palette.primary.main, 0.12),
                    }
                  }
                }}
              >
                <ListItemText
                  primary={cat.name}
                  primaryTypographyProps={{
                    fontWeight: selectedCategory === cat.id ? 700 : 500,
                    fontSize: '0.95rem'
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      {/* Price Slider */}
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, fontFamily: 'Outfit' }}>
          Price Range
        </Typography>
        <Slider
          value={priceRange}
          onChange={handlePriceChange}
          valueLabelDisplay="auto"
          min={0}
          max={1000}
          color="primary"
          valueLabelFormat={(value) => `$${value}`}
          sx={{ mx: 1, width: '92%' }}
        />
        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            Min: ${priceRange[0]}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            Max: ${priceRange[1]}
          </Typography>
        </Stack>
      </Box>

      <Divider />

      {/* Customer Review Filter */}
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, fontFamily: 'Outfit' }}>
          Customer Rating
        </Typography>
        <Stack spacing={1}>
          {[4, 3, 2].map((stars) => (
            <Button
              key={stars}
              onClick={() => handleRatingSelect(stars)}
              variant={ratingFilter === stars ? 'contained' : 'text'}
              color={ratingFilter === stars ? 'primary' : 'inherit'}
              size="small"
              sx={{
                justifyContent: 'flex-start',
                py: 0.8,
                px: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                bgcolor: ratingFilter === stars ? 'primary.main' : 'transparent',
                color: ratingFilter === stars ? 'primary.contrastText' : 'text.secondary',
                '&:hover': {
                  bgcolor: ratingFilter === stars ? 'primary.dark' : alpha(theme.palette.action.hover, 0.06),
                }
              }}
              fullWidth
            >
              <Rating value={stars} readOnly size="small" sx={{ mr: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                &amp; Up
              </Typography>
            </Button>
          ))}
        </Stack>
      </Box>

      {/* Reset Button */}
      {activeFiltersCount() > 0 && (
        <Button
          variant="outlined"
          color="error"
          startIcon={<ResetIcon />}
          onClick={resetFilters}
          fullWidth
          sx={{ py: 1, borderRadius: 2 }}
        >
          Reset All Filters
        </Button>
      )}
    </Stack>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>
      {/* Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1 }}>
          Product Drops
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse premium items designed to support functional efficiency and high aesthetic appeal.
        </Typography>
      </Box>

      {/* Catalog Bar (Sort, Search info, layout togglers) */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 4,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
            Showing {filteredProducts.length} of {products.length} products
          </Typography>
          {activeFiltersCount() > 0 && (
            <Chip
              label={`${activeFiltersCount()} active filter(s)`}
              size="small"
              color="primary"
              variant="outlined"
              onDelete={resetFilters}
              sx={{ fontWeight: 600 }}
            />
          )}
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
          {/* Mobile Filter Toggle */}
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            onClick={() => setMobileFilterOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, borderRadius: 8 }}
          >
            Filters
          </Button>

          {/* Sort Controller */}
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel id="sort-label">Sort By</InputLabel>
            <Select
              labelId="sort-label"
              id="sort-select"
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
              sx={{ borderRadius: 8 }}
            >
              <MenuItem value="featured">Featured Drops</MenuItem>
              <MenuItem value="price-low-high">Price: Low to High</MenuItem>
              <MenuItem value="price-high-low">Price: High to Low</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
            </Select>
          </FormControl>

          {/* Grid/List View Toggler */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 8,
              p: 0.5,
              display: { xs: 'none', sm: 'flex' }
            }}
          >
            <IconButton
              size="small"
              onClick={() => setViewMode('grid')}
              color={viewMode === 'grid' ? 'primary' : 'default'}
              sx={{ bgcolor: viewMode === 'grid' ? alpha(theme.palette.primary.main, 0.08) : 'transparent' }}
            >
              <GridIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setViewMode('list')}
              color={viewMode === 'list' ? 'primary' : 'default'}
              sx={{ bgcolor: viewMode === 'list' ? alpha(theme.palette.primary.main, 0.08) : 'transparent' }}
            >
              <ListIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Paper>

      {/* Main Grid Layout */}
      <Grid container spacing={4}>
        {/* Sidebar Filters (Desktop) */}
        <Grid item xs={12} md={3} sx={{ display: { xs: 'none', md: 'block' } }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
              position: 'sticky',
              top: 100
            }}
          >
            <FilterControls />
          </Paper>
        </Grid>

        {/* Products Grid / List */}
        <Grid item xs={12} md={9}>
          {filteredProducts.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: 8,
                textAlign: 'center',
                border: '1px dashed',
                borderColor: 'divider',
                borderRadius: 4,
                bgcolor: 'background.neutral'
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                No Products Found
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 380, mx: 'auto' }}>
                We couldn't find any products matching your active filters. Try loosening your price limit, altering your search, or selecting another category.
              </Typography>
              <Button variant="contained" startIcon={<ResetIcon />} onClick={resetFilters}>
                Clear All Filters
              </Button>
            </Paper>
          ) : viewMode === 'grid' ? (
            // Grid Layout
            <Grid  container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
              {filteredProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          ) : (
            // List Layout
            <Stack spacing={3.5}>
              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <Card
                    key={product.id}
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      cursor: 'pointer',
                      position: 'relative',
                      height: '100%',
                      '&:hover .list-image': {
                        transform: 'scale(1.05)',
                      }
                    }}
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    {/* Left Image Section */}
                    <Box
                      sx={{
                        width: { xs: '100%', sm: 260 },
                        position: 'relative',
                        overflow: 'hidden',
                        minHeight: 220,
                        bgcolor: 'background.neutral'
                      }}
                    >
                      <CardMedia
                        className="list-image"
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
                    </Box>

                    {/* Right Info Section */}
                    <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}
                          >
                            {product.category}
                          </Typography>
                          <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5, mb: 1 }}>
                            {product.name}
                          </Typography>
                        </Box>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          color={isWishlisted ? 'error' : 'default'}
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            bgcolor: 'background.paper'
                          }}
                        >
                          {isWishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                        </IconButton>
                      </Stack>

                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 2 }}>
                        <Rating value={product.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          ({product.reviewsCount} reviews)
                        </Typography>
                      </Stack>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 3,
                          lineHeight: 1.6,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {product.description}
                      </Typography>

                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mt: 'auto' }}
                      >
                        <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                          ${product.price.toFixed(2)}
                        </Typography>
                        <Button
                          variant="contained"
                          color="primary"
                          disabled={!product.inStock}
                          startIcon={<AddCartIcon />}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product, 1, product.colors?.[0] || null, product.sizes?.[0] || null);
                          }}
                        >
                          Add to Cart
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          )}
        </Grid>
      </Grid>

      {/* Mobile Filters Drawer */}
      <Drawer
        anchor="bottom"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            p: 3,
            maxHeight: '80vh',
            boxSizing: 'border-box'
          }
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800 }}>
            Filter Products
          </Typography>
          <Button onClick={() => setMobileFilterOpen(false)}>Done</Button>
        </Stack>
        <Divider sx={{ mb: 3 }} />
        <Box sx={{ overflowY: 'auto', pb: 2 }}>
          <FilterControls />
        </Box>
      </Drawer>
    </Container>
  );
}
