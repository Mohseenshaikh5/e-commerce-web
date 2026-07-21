import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
  Stack,
  Divider,
  useTheme,
  Alert,
  Snackbar
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  GitHub,
  ShoppingBag as LogoIcon,
  Send as SendIcon
} from '@mui/icons-material';

export default function Footer() {
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [email, setEmail] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setOpenSnackbar(true);
      setEmail('');
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: theme.palette.mode === 'light' ? '#0f172a' : '#030712',
        color: '#94a3b8',
        pt: 8,
        pb: 4,
        mt: 'auto',
        borderTop: '1px solid',
        borderColor: theme.palette.mode === 'light' ? '#1e293b' : '#111827',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Stack spacing={2.5}>
              <Stack direction="row" spacing={1} alignItems="center" onClick={() => navigate('/')} sx={{ cursor: 'pointer' }}>
                <LogoIcon sx={{ color: 'primary.light', fontSize: 30 }} />
                <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, color: '#f8fafc' }}>
                  ApexCart
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ lineHeight: 1.7, maxWidth: 300 }}>
                Crafting premium modern lifestyles. We source the finest components, textiles, and products to elevate your standard of daily living.
              </Typography>
              <Stack direction="row" spacing={1}>
                {[Facebook, Twitter, Instagram, LinkedIn, GitHub].map((Icon, idx) => (
                  <IconButton
                    key={idx}
                    sx={{
                      color: '#94a3b8',
                      bgcolor: '#1e293b',
                      '&:hover': {
                        color: 'primary.light',
                        bgcolor: 'primary.dark',
                        transform: 'translateY(-3px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                    size="small"
                  >
                    <Icon fontSize="small" />
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle1" sx={{ color: '#f8fafc', fontWeight: 700, mb: 2.5, fontFamily: 'Outfit' }}>
              Shop Categories
            </Typography>
            <Stack spacing={1.5}>
              <Button onClick={() => navigate('/products')} sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                All Products
              </Button>
              <Button onClick={() => navigate('/products')} sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Electronics
              </Button>
              <Button onClick={() => navigate('/products')} sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Fashion Apparel
              </Button>
              <Button onClick={() => navigate('/products')} sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Luxury Accessories
              </Button>
            </Stack>
          </Grid>

          {/* Customer Support */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle1" sx={{ color: '#f8fafc', fontWeight: 700, mb: 2.5, fontFamily: 'Outfit' }}>
              Support
            </Typography>
            <Stack spacing={1.5}>
              <Button sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Help Center
              </Button>
              <Button sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Track Your Order
              </Button>
              <Button sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Returns & Exchanges
              </Button>
              <Button sx={{ color: 'inherit', p: 0, justifyContent: 'flex-start', '&:hover': { color: '#f8fafc' } }}>
                Terms & Conditions
              </Button>
            </Stack>
          </Grid>

          {/* Newsletter Subscribe */}
          {/* <Grid item xs={12} sm={4} md={3}>
            <Typography variant="subtitle1" sx={{ color: '#f8fafc', fontWeight: 700, mb: 2.5, fontFamily: 'Outfit' }}>
              Newsletter
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>
              Subscribe to get alerts about drops, exclusive deals, and premium catalog launches.
            </Typography>
            <Box component="form" onSubmit={handleSubscribe}>
              <Stack direction="row" spacing={1}>
                <TextField
                  placeholder="Enter email..."
                  size="small"
                  variant="outlined"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  sx={{
                    bgcolor: '#1e293b',
                    borderRadius: 24,
                    '& .MuiOutlinedInput-root': {
                      color: '#f8fafc',
                      borderRadius: 24,
                      '& fieldset': { border: 'none' },
                    },
                    input: { py: 1.2 }
                  }}
                  fullWidth
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  sx={{
                    borderRadius: '50%',
                    minWidth: 44,
                    height: 44,
                    p: 0,
                    boxShadow: 'none'
                  }}
                >
                  <SendIcon fontSize="small" sx={{ color: '#ffffff' }} />
                </Button>
              </Stack>
            </Box>
          </Grid> */}
        </Grid>

        <Divider sx={{ my: 5, borderColor: '#1e293b' }} />

        {/* Footer Bottom */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="caption" sx={{ fontSize: '0.8rem' }}>
            &copy; {new Date().getFullYear()} ApexCart Inc. All rights reserved. Made for design enthusiasts.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Button sx={{ color: 'inherit', fontSize: '0.75rem', p: 0, '&:hover': { color: '#f8fafc' } }}>
              Privacy Policy
            </Button>
            <Button sx={{ color: 'inherit', fontSize: '0.75rem', p: 0, '&:hover': { color: '#f8fafc' } }}>
              Terms of Use
            </Button>
            <Button sx={{ color: 'inherit', fontSize: '0.75rem', p: 0, '&:hover': { color: '#f8fafc' } }}>
              Sitemap
            </Button>
          </Stack>
        </Stack>
      </Container>

      {/* Snackbar for Newsletter Subscription */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Thank you for subscribing! Check your inbox soon.
        </Alert>
      </Snackbar>
    </Box>
  );
}
