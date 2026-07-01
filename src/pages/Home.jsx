import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
  Rating,
  Avatar,
  useTheme,
  alpha
} from '@mui/material';

import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { CategoryData } from './category';
import CheckroomIcon from '@mui/icons-material/Checkroom'; // if using
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';
import SpaIcon from '@mui/icons-material/Spa';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import ToysIcon from '@mui/icons-material/Toys';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import PetsIcon from '@mui/icons-material/Pets';
import {
  Devices as DevicesIcon,
  Checkroom as FashionIcon,
  Watch as AccessoriesIcon,
  Chair as ChairIcon,
  ArrowForward as ArrowIcon,
  FormatQuote as QuoteIcon
} from '@mui/icons-material';

 const categoriesData = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: <DevicesIcon sx={{ fontSize: 32 }} />,
    count: '3 Products',
    bg: 'rgba(79, 70, 229, 0.08)'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: <FashionIcon sx={{ fontSize: 32 }} />,
    count: '2 Products',
    bg: 'rgba(217, 119, 6, 0.08)'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: <AccessoriesIcon sx={{ fontSize: 32 }} />,
    count: '2 Products',
    bg: 'rgba(16, 185, 129, 0.08)'
  },
  {
    id: 'home-office',
    name: 'Home & Office',
    icon: <ChairIcon sx={{ fontSize: 32 }} />,
    count: '2 Products',
    bg: 'rgba(236, 72, 153, 0.08)'
  },
  {
    id: 'books',
    name: 'Books',
    icon: <MenuBookIcon sx={{ fontSize: 32 }} />,
    count: '5 Products',
    bg: 'rgba(59, 130, 246, 0.08)'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: <SportsBasketballIcon sx={{ fontSize: 32 }} />,
    count: '4 Products',
    bg: 'rgba(239, 68, 68, 0.08)'
  },
  {
    id: 'beauty',
    name: 'Beauty',
    icon: <SpaIcon sx={{ fontSize: 32 }} />,
    count: '6 Products',
    bg: 'rgba(244, 114, 182, 0.08)'
  },
  {
    id: 'groceries',
    name: 'Groceries',
    icon: <ShoppingBasketIcon sx={{ fontSize: 32 }} />,
    count: '12 Products',
    bg: 'rgba(34, 197, 94, 0.08)'
  },
  {
    id: 'toys',
    name: 'Toys',
    icon: <ToysIcon sx={{ fontSize: 32 }} />,
    count: '4 Products',
    bg: 'rgba(168, 85, 247, 0.08)'
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: <DirectionsCarIcon sx={{ fontSize: 32 }} />,
    count: '3 Products',
    bg: 'rgba(14, 165, 233, 0.08)'
  },
  {
    id: 'health',
    name: 'Health',
    icon: <HealthAndSafetyIcon sx={{ fontSize: 32 }} />,
    count: '5 Products',
    bg: 'rgba(34, 197, 94, 0.12)'
  },
  {
    id: 'pets',
    name: 'Pet Supplies',
    icon: <PetsIcon sx={{ fontSize: 32 }} />,
    count: '3 Products',
    bg: 'rgba(245, 158, 11, 0.08)'
  }
];

export default function Home() {
  const { products, setSelectedCategory } = useShop();
  const navigate = useNavigate();
  const theme = useTheme();

  // Get featured products (isFeatured: true)
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);



  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    navigate('/products');
  };

  return (
    <Box sx={{ overflowX: 'hidden' }}>
      {/* 1. Hero Section */}
      <Box
        sx={{
          position: 'relative',
          bgcolor: theme.palette.mode === 'light' ? '#f1f5f9' : '#030712',
          background: theme.palette.mode === 'light'
            ? 'radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.15) 0%, rgba(248, 250, 252, 0) 60%)'
            : 'radial-gradient(circle at 80% 20%, rgba(129, 140, 248, 0.15) 0%, rgba(7, 10, 19, 0) 60%)',
          py: { xs: 8, md: 12 },
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            {/* Left Info Column */}
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    bgcolor: theme.palette.mode === 'light' ? 'rgba(79, 70, 229, 0.08)' : 'rgba(129, 140, 248, 0.12)',
                    px: 2,
                    py: 0.8,
                    borderRadius: 4,
                    mb: 3,
                    border: '1px solid',
                    borderColor: 'primary.light',
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 1 }}>
                    NEW SUMMER DROP IS ACTIVE
                  </Typography>
                </Box>

                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                    lineHeight: 1.1,
                    mb: 2.5,
                    color: 'text.primary'
                  }}
                >
                  Modern Craftsmanship.{' '}
                  <span style={{ color: theme.palette.primary.main }}>Everyday Luxury.</span>
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', mb: 4, lineHeight: 1.7, maxWidth: 480 }}>
                  Discover our highly curated collection of designer mechanical keyboards, premium acoustics, high-density commuter backpacks, and minimalist home office setups.
                </Typography>

                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<ArrowIcon />}
                    onClick={() => {
                      setSelectedCategory('all');
                      navigate('/products');
                    }}
                    sx={{ py: 1.5, px: 3.5, fontSize: '0.95rem', borderRadius: 8 }}
                  >
                    Explore Drops
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    size="large"
                    onClick={() => handleCategoryClick('electronics')}
                    sx={{ py: 1.5, px: 3.5, fontSize: '0.95rem', borderRadius: 8 }}
                  >
                    View Devices
                  </Button>
                </Stack>
              </motion.div>
            </Grid>

            {/* Right Graphic Column */}
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    maxHeight: { xs: 350, md: 500 },
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  {/* Glowing backing blob */}
                  <Box
                    sx={{
                      position: 'absolute',
                      width: { xs: 260, md: 400 },
                      height: { xs: 260, md: 400 },
                      borderRadius: '50%',
                      background: theme.palette.mode === 'light'
                        ? 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(245, 158, 11, 0.2) 70%)'
                        : 'radial-gradient(circle, rgba(129, 140, 248, 0.3) 0%, rgba(251, 191, 36, 0.1) 70%)',
                      filter: 'blur(40px)',
                      zIndex: 1,
                    }}
                  />
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
                    alt="Premium Setup Showcase"
                    sx={{
                      width: '90%',
                      borderRadius: 6,
                      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                      border: '2px solid',
                      borderColor: 'divider',
                      zIndex: 2,
                      transform: 'perspective(1000px) rotateY(-8deg) rotateX(5deg)',
                      transition: 'transform 0.5s ease',
                      '&:hover': {
                        transform: 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
                      }
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2. Categories Showcase */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography
          variant="h3"
          align="center"
          sx={{ mb: 1, fontFamily: 'Outfit', fontWeight: 800 }}
        >
          Explore Curated Categories
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          align="center"
          sx={{ mb: 6, maxWidth: 500, mx: 'auto' }}
        >
          Each item is carefully picked to fit within a sleek, modern aesthetic and satisfy functional excellence.
        </Typography>

        <Grid container spacing={3}>
        <CategoryData categories={categoriesData} onShowCategory={handleCategoryClick}/>
        </Grid>
      </Container>

      {/* 3. Featured Products */}
      <Box sx={{ bgcolor: 'background.neutral', py: 10 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
            <Box>
              <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1 }}>
                Best Sellers & Drops
              </Typography>
              <Typography variant="body1" color="text.secondary">
                The highest-rated workspace gear and fashion products, chosen by developers and designers.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              color="primary"
              endIcon={<ArrowIcon />}
              onClick={() => {
                setSelectedCategory('all');
                navigate('/products');
              }}
              sx={{ mt: { xs: 2, sm: 0 } }}
            >
              Browse Full Catalog
            </Button>
          </Stack>

          <Grid container spacing={4}>
            {featuredProducts.map((product, index) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  style={{ height: '100%' }}
                >
                  <ProductCard product={product} />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. Split Promotion Banner */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {/* Promo 1 */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: 6,
                overflow: 'hidden',
                height: 320,
                display: 'flex',
                alignItems: 'center',
                px: { xs: 4, md: 6 },
                background: 'linear-gradient(rgba(15, 23, 42, 0.65), rgba(15, 23, 42, 0.65)), url("https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'
              }}
            >
              <Box>
                <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 800, mb: 1, fontFamily: 'Outfit' }}>
                  Smart Devices Up to 25% Off
                </Typography>
                <Typography variant="body2" sx={{ color: '#cbd5e1', mb: 3, maxWidth: 320 }}>
                  Elevate your output with curated mechanical keyboards, smart lamps, and Curved Creator displays.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleCategoryClick('electronics')}
                >
                  Shop Hardware
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Promo 2 */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: 6,
                overflow: 'hidden',
                height: 320,
                display: 'flex',
                alignItems: 'center',
                px: { xs: 4, md: 6 },
                background: 'linear-gradient(rgba(15, 23, 42, 0.65), rgba(15, 23, 42, 0.65)), url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'
              }}
            >
              <Box>
                <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 800, mb: 1, fontFamily: 'Outfit' }}>
                  The Premium Apparel Drop
                </Typography>
                <Typography variant="body2" sx={{ color: '#cbd5e1', mb: 3, maxWidth: 320 }}>
                  Minimalist Australian Merino Wool trench coats and TPU waterproof backpacks engineered for commuters.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => handleCategoryClick('fashion')}
                >
                  Explore Outfits
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* 5. Testimonial Section */}
      <Box sx={{ bgcolor: 'background.neutral', py: 10, borderTop: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 1 }}>
            Trusted by Creators
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 6 }}>
            What designers and engineers are saying about ApexCart workspace gear.
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                quote: "The Nomadic backpack is easily the best commuter bag I've ever owned. Heavy London rain does not stand a chance. Sleek, minimalist design fits right into client meetings.",
                author: "Sarah Jenkins",
                role: "Senior UX Designer",
                rating: 5,
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
              },
              {
                quote: "Absolutely beautiful keyboard acoustics. The Brown switches are lubed perfectly out of the box and the aluminum casing adds substantial weight. An absolute programming dream.",
                author: "Daniel Craig",
                role: "Core Platform Engineer",
                rating: 5,
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
              },
              {
                quote: "ApexCart noise cancelling headphones are my new go-to. Commutes, office focus sessions, phone calls—the ANC handles it all and the battery holds up for days.",
                author: "Nora Chen",
                role: "Product Architect",
                rating: 5,
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80"
              }
            ].map((test, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%', position: 'relative', overflow: 'visible', pt: 3 }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <QuoteIcon sx={{ fontSize: 48, color: 'primary.light', opacity: 0.15, position: 'absolute', top: 20, left: 16 }} />
                    <Rating value={test.rating} readOnly size="small" sx={{ mb: 2 }} />
                    <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 3, flexGrow: 1, lineHeight: 1.6, zIndex: 2 }}>
                      "{test.quote}"
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={test.avatar} sx={{ width: 44, height: 44 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {test.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          {test.role}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
