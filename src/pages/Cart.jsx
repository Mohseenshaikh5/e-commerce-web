import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Paper,
  Button,
  IconButton,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  TextField,
  Alert
} from '@mui/material';
import {
  DeleteOutlined as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCartOutlined as CartIcon,
  LocalMallOutlined as MallIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';

export default function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    cartTax,
    shippingFee,
    cartTotal
  } = useShop();

  const handleQuantityChange = (item, newQty) => {
    updateCartQuantity(item.product.id, item.color?.hex, item.size, newQty);
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <CartIcon sx={{ fontSize: 72, color: 'text.disabled', mb: 2, opacity: 0.3 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Your Cart is Empty
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          It looks like you haven't added any products to your cart yet. Discover workspace gear and premium drops in our store.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/products')} sx={{ px: 4, py: 1.2 }}>
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4 }}>
        Your Shopping Cart
      </Typography>

      <Grid container spacing={5}>
        {/* Cart items list */}
        <Grid item xs={12} md={8}>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <Table aria-label="cart items table">
              <TableHead sx={{ bgcolor: 'background.neutral' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Quantity</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Total Price</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.map((item) => (
                  <TableRow key={`${item.product.id}-${item.color?.name || ''}-${item.size || ''}`}>
                    {/* Product Cell */}
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          src={item.product.image}
                          variant="rounded"
                          sx={{ width: 64, height: 64, border: '1px solid', borderColor: 'divider' }}
                        />
                        <Box>
                          <Typography
                            variant="subtitle1"
                            onClick={() => navigate(`/products/${item.product.id}`)}
                            sx={{ fontWeight: 700, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                          >
                            {item.product.name}
                          </Typography>
                          <Stack direction="row" spacing={1.5} sx={{ mt: 0.5 }}>
                            {item.color && (
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <Box
                                  sx={{
                                    width: 10,
                                    height: 10,
                                    borderRadius: '50%',
                                    bgcolor: item.color.hex,
                                    border: '1px solid',
                                    borderColor: 'divider'
                                  }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                  {item.color.name}
                                </Typography>
                              </Stack>
                            )}
                            {item.size && (
                              <Typography variant="caption" color="text.secondary">
                                Size: {item.size}
                              </Typography>
                            )}
                          </Stack>
                        </Box>
                      </Stack>
                    </TableCell>

                    {/* Quantity Cell */}
                    <TableCell align="center">
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="center"
                        sx={{
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 8,
                          width: 'fit-content',
                          mx: 'auto',
                          px: 0.5
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(item, item.quantity - 1)}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography variant="body2" sx={{ mx: 1.5, fontWeight: 700 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(item, item.quantity + 1)}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>

                    {/* Price Cell */}
                    <TableCell align="right">
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </Typography>
                    </TableCell>

                    {/* Actions Cell */}
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        onClick={() => removeFromCart(item.product.id, item.color?.hex, item.size)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Action Row */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Button
              variant="outlined"
              color="error"
              onClick={clearCart}
              sx={{ borderRadius: 6 }}
            >
              Clear Cart
            </Button>
            <Button
              variant="text"
              startIcon={<MallIcon />}
              onClick={() => navigate('/products')}
              sx={{ fontWeight: 600 }}
            >
              Continue Shopping
            </Button>
          </Stack>
        </Grid>

        {/* Cart summary calculations Card */}
        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ p: 4, borderRadius: 3, bgcolor: 'background.neutral' }}>
            <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3 }}>
              Cart Totals
            </Typography>

            <Stack spacing={2} sx={{ mb: 3 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>${cartSubtotal.toFixed(2)}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Estimated Tax (8%)</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>${cartTax.toFixed(2)}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Shipping Fee</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </Typography>
              </Stack>
            </Stack>

            {shippingFee > 0 && (
              <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                Add another <strong>${(150 - cartSubtotal).toFixed(2)}</strong> for FREE Shipping!
              </Alert>
            )}

            <Divider sx={{ my: 2.5 }} />

            <Stack direction="row" justifyContent="space-between" sx={{ mb: 4 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
                ${cartTotal.toFixed(2)}
              </Typography>
            </Stack>

            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              onClick={() => navigate('/checkout')}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700, borderRadius: 24 }}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
