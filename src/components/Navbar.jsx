import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Stack,
  useTheme,
  Tooltip
} from '@mui/material';
import {
  Search as SearchIcon,
  ShoppingCartOutlined as CartIcon,
  FavoriteBorder as WishlistIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Menu as MenuIcon,
  PersonOutlined as ProfileIcon,
  ShoppingBag as LogoIcon
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { useShop } from '../context/ShopContext';
import CartDrawer from './CartDrawer';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 24,
  backgroundColor: theme.palette.mode === 'light' 
    ? alpha(theme.palette.primary.main, 0.05) 
    : alpha(theme.palette.common.white, 0.05),
  '&:hover': {
    backgroundColor: theme.palette.mode === 'light' 
      ? alpha(theme.palette.primary.main, 0.08) 
      : alpha(theme.palette.common.white, 0.08),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
  border: '1px solid',
  borderColor: theme.palette.mode === 'light' 
    ? alpha(theme.palette.primary.main, 0.1) 
    : alpha(theme.palette.divider, 0.5),
  transition: 'all 0.3s ease',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '240px',
      '&:focus': {
        width: '320px',
      },
    },
  },
}));

export default function Navbar() {
  const {
    themeMode,
    toggleThemeMode,
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery
  } = useShop();

  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/products') {
      navigate('/products');
    }
  };

  const menuItems = [
    { text: 'Home', path: '/' },
    { text: 'Shop', path: '/products' },
    { text: 'Wishlist', path: '/wishlist' },
    { text: 'Profile', path: '/profile' }
  ];

  const drawer = (
    <Box sx={{ width: 250, pt: 2 }} role="presentation">
      <Stack direction="row" spacing={1} sx={{ px: 2.5, mb: 3 }} alignItems="center">
        <LogoIcon color="primary" />
        <Typography variant="h6" sx={{ fontFamily: 'Outfit', fontWeight: 800, color: 'primary.main' }}>
          ApexCart
        </Typography>
      </Stack>
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text} 
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{
              backgroundColor: location.pathname === item.path ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
              color: location.pathname === item.path ? 'primary.main' : 'text.primary',
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.04),
              },
              mb: 0.5,
              mx: 1,
              borderRadius: 2,
              width: 'auto'
            }}
          >
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{ style: { fontWeight: location.pathname === item.path ? 700 : 500 } }} 
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" sx={{ top: 0, zIndex: 1100 }}>
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          
          {/* Logo & Mobile Menu Trigger */}
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 1, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            <Stack 
              direction="row" 
              spacing={1} 
              alignItems="center" 
              onClick={() => navigate('/')} 
              sx={{ cursor: 'pointer' }}
            >
              <LogoIcon 
                color="primary" 
                sx={{ 
                  fontSize: 28,
                  animation: 'spin 20s linear infinite',
                  '@keyframes spin': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' }
                  }
                }} 
              />
              <Typography
                variant="h5"
                noWrap
                sx={{
                  fontFamily: 'Outfit',
                  fontWeight: 800,
                  background: themeMode === 'light' 
                    ? 'linear-gradient(45deg, #4f46e5 30%, #d97706 90%)'
                    : 'linear-gradient(45deg, #818cf8 30%, #fbbf24 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                ApexCart
              </Typography>
            </Stack>
          </Stack>

          {/* Desktop Navigation Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {menuItems.map((item) => (
              <Button
                key={item.text}
                onClick={() => navigate(item.path)}
                sx={{
                  color: location.pathname === item.path ? 'primary.main' : 'text.primary',
                  fontWeight: location.pathname === item.path ? 700 : 500,
                  fontSize: '0.95rem',
                  position: 'relative',
                  px: 2,
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 4,
                    left: 16,
                    right: 16,
                    height: '2px',
                    backgroundColor: 'primary.main',
                    transform: location.pathname === item.path ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover::after': {
                    transform: 'scaleX(1)'
                  }
                }}
              >
                {item.text}
              </Button>
            ))}
          </Box>

          {/* Search bar & Action Icons */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            {/* Search Box */}
            <Search sx={{ display: { xs: 'none', sm: 'block' } }}>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search premium products..."
                inputProps={{ 'aria-label': 'search' }}
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </Search>

            {/* Dark Mode Toggle */}
            <Tooltip title={themeMode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}>
              <IconButton onClick={toggleThemeMode} color="inherit" sx={{ ml: 1 }}>
                {themeMode === 'light' ? <DarkModeIcon /> : <LightModeIcon sx={{ color: 'secondary.main' }} />}
              </IconButton>
            </Tooltip>

            {/* Wishlist */}
            <Tooltip title="View Wishlist">
              <IconButton color="inherit" onClick={() => navigate('/wishlist')}>
                <Badge badgeContent={wishlist.length} color="secondary">
                  <WishlistIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Cart Icon */}
            <Tooltip title="View Cart">
              <IconButton color="inherit" onClick={() => setCartOpen(true)}>
                <Badge badgeContent={cartCount} color="primary">
                  <CartIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Profile Link */}
            <Tooltip title="View Profile">
              <IconButton color="inherit" onClick={() => navigate('/profile')} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                <ProfileIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer menu */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { borderTopRightRadius: 16, borderBottomRightRadius: 16 } }}
      >
        {drawer}
      </Drawer>

      {/* Cart drawer slideout */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
