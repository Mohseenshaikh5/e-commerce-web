import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Paper,
  Avatar,
  Stack,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Button,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  ExpandMore as ExpandIcon,
  Person as UserIcon,
  ShoppingBagOutlined as BagIcon,
  Email as EmailIcon,
  Home as HomeIcon,
  LocalPhone as PhoneIcon
} from '@mui/icons-material';

export default function Profile() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  // Fetch orders from localStorage on load
  useEffect(() => {
    const savedOrders = localStorage.getItem('shopOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const handleClearHistory = () => {
    localStorage.removeItem('shopOrders');
    setOrders([]);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4 }}>
        User Account
      </Typography>

      <Grid container spacing={5}>
        {/* Left Column: Profile Card */}
        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ p: 4, borderRadius: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 90,
                height: 90,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '2.5rem',
                fontWeight: 700
              }}
            >
              AR
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5, fontFamily: 'Outfit' }}>
              Austin Rivers
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, fontWeight: 500 }}>
              Premium Creator Member
            </Typography>

            <Divider sx={{ mb: 3.5 }} />

            {/* Profile specifications */}
            <Stack spacing={2.5} sx={{ textAlign: 'left' }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <EmailIcon color="action" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>
                    Email Address
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    austin.rivers@creator.io
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <PhoneIcon color="action" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>
                    Phone Number
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    +1 (555) 019-2834
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <HomeIcon color="action" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>
                    Default Shipping Address
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    842 Designer Way, San Francisco, CA 94103
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Paper>
        </Grid>

        {/* Right Column: Order History */}
        <Grid item xs={12} md={8}>
          <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800 }}>
                Order History ({orders.length})
              </Typography>
              {orders.length > 0 && (
                <Button variant="text" color="error" size="small" onClick={handleClearHistory}>
                  Clear History
                </Button>
              )}
            </Stack>

            {orders.length === 0 ? (
              <Box
                sx={{
                  py: 6,
                  textAlign: 'center',
                  bgcolor: 'background.neutral',
                  borderRadius: 3,
                  border: '1px dashed',
                  borderColor: 'divider'
                }}
              >
                <BagIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1.5, opacity: 0.4 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                  No Orders Placed Yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  When you check out and complete a purchase, your orders will appear here.
                </Typography>
                <Button variant="contained" size="small" onClick={() => navigate('/products')}>
                  Shop Catalog
                </Button>
              </Box>
            ) : (
              <Stack spacing={2}>
                {orders.map((order, idx) => (
                  <Accordion key={order.orderId} variant="outlined" sx={{ borderRadius: '8px !important', overflow: 'hidden' }}>
                    <AccordionSummary expandIcon={<ExpandIcon />}>
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={{ xs: 1.5, sm: 4 }}
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        sx={{ width: '100%', pr: 2 }}
                      >
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                          ID: {order.orderId}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Placed: {order.date}
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                          Total: ${order.total.toFixed(2)}
                        </Typography>
                        <Chip
                          label={idx === 0 ? 'Processing' : 'Delivered'}
                          color={idx === 0 ? 'primary' : 'success'}
                          size="small"
                          sx={{ fontWeight: 700, fontSize: '0.7rem', height: 20 }}
                        />
                      </Stack>
                    </AccordionSummary>
                    <AccordionDetails sx={{ bgcolor: 'background.neutral', p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                      {/* Products purchased list */}
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                        Items Purchased
                      </Typography>
                      <List disablePadding sx={{ mb: 3 }}>
                        {order.items.map((item, iIndex) => (
                          <ListItem key={iIndex} sx={{ px: 0, py: 1 }} divider={iIndex < order.items.length - 1}>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {item.name}
                                </Typography>
                              }
                              secondary={
                                <Typography variant="caption" color="text.secondary">
                                  Qty: {item.quantity} {item.color ? `| ${item.color.name}` : ''} {item.size ? `| Size: ${item.size}` : ''}
                                </Typography>
                              }
                            />
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              ${(item.price * item.quantity).toFixed(2)}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>

                      {/* Delivery Address */}
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                            Delivery Address
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.5 }}>
                            {order.shippingDetails?.firstName} {order.shippingDetails?.lastName}<br />
                            {order.shippingDetails?.address}<br />
                            {order.shippingDetails?.city}, {order.shippingDetails?.state} {order.shippingDetails?.zip}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} sx={{ textAlign: { sm: 'right' } }}>
                          <Stack spacing={0.5} sx={{ mt: { xs: 2, sm: 0 } }}>
                            <Typography variant="body2">Subtotal: ${order.subtotal?.toFixed(2)}</Typography>
                            <Typography variant="body2">Tax (8%): ${order.tax?.toFixed(2)}</Typography>
                            <Typography variant="body2">Shipping: {order.shipping === 0 ? 'FREE' : `$${order.shipping?.toFixed(2)}`}</Typography>
                          </Stack>
                        </Grid>
                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
