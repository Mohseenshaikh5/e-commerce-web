import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Button,
  Divider,
  Stack,
  Tooltip
} from '@mui/material';
import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  DeleteOutlined as DeleteIcon,
  ShoppingCartOutlined as CartIcon
} from '@mui/icons-material';
import { useShop } from '../context/ShopContext';

export default function CartDrawer({ open, onClose }) {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount
  } = useShop();

  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  const handleViewProducts = () => {
    onClose();
    navigate('/products');
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 400 },
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box'
        }
      }}
    >
      {/* Drawer Header */}
      <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <CartIcon color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Your Cart ({cartCount})
          </Typography>
        </Stack>
        <IconButton onClick={onClose} edge="end" aria-label="close">
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />

      {/* Cart Items List */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 2, py: 1 }}>
        {cart.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '70%',
              textAlign: 'center',
              p: 3
            }}
          >
            <CartIcon sx={{ fontSize: 72, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 260 }}>
              Looks like you haven't added anything to your cart yet. Let's start shopping!
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={handleViewProducts}
            >
              Browse Products
            </Button>
          </Box>
        ) : (
          <List disablePadding>
            {cart.map((item, index) => (
              <React.Fragment key={`${item.product.id}-${item.color?.name || ''}-${item.size || ''}`}>
                <ListItem
                  alignItems="flex-start"
                  sx={{ py: 2, px: 1 }}
                  secondaryAction={
                    <Tooltip title="Remove item">
                      <IconButton
                        edge="end"
                        aria-label="delete"
                        onClick={() => removeFromCart(item.product.id, item.color?.hex, item.size)}
                        color="error"
                        sx={{ opacity: 0.8, '&:hover': { opacity: 1 } }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  }
                >
                  <ListItemAvatar sx={{ mr: 2 }}>
                    <Avatar
                      src={item.product.image}
                      variant="rounded"
                      sx={{ width: 70, height: 70, border: '1px solid', borderColor: 'divider' }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          pr: 4,
                          cursor: 'pointer',
                          '&:hover': { color: 'primary.main' }
                        }}
                        onClick={() => {
                          onClose();
                          navigate(`/products/${item.product.id}`);
                        }}
                      >
                        {item.product.name}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 0.5 }}>
                        {/* Attributes (Color/Size) */}
                        <Stack direction="row" spacing={1.5} sx={{ mb: 1 }}>
                          {item.color && (
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Box
                                sx={{
                                  width: 12,
                                  height: 12,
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
                              Size: <strong>{item.size}</strong>
                            </Typography>
                          )}
                        </Stack>

                        {/* Quantity and Price */}
                        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1 }}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            sx={{
                              border: '1px solid',
                              borderColor: 'divider',
                              borderRadius: 8,
                              px: 0.5
                            }}
                          >
                            <IconButton
                              size="small"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.color?.hex,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="body2" sx={{ mx: 1.5, fontWeight: 600 }}>
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.color?.hex,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                          <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </Typography>
                        </Stack>
                      </Box>
                    }
                  />
                </ListItem>
                {index < cart.length - 1 && <Divider component="li" />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Box>

      {/* Cart Summary & Action Buttons */}
      {cart.length > 0 && (
        <Box sx={{ p: 2.5, bgcolor: 'background.neutral' }}>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.secondary' }}>
              Subtotal:
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              ${cartSubtotal.toFixed(2)}
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, fontSize: '0.85rem' }}>
            Shipping and taxes are calculated at checkout. Enjoy free shipping for orders over $150.
          </Typography>
          <Stack spacing={1.5}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleCheckoutClick}
              fullWidth
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700 }}
            >
              Checkout Now
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              onClick={() => {
                onClose();
                navigate('/cart');
              }}
              fullWidth
              sx={{ py: 1.2, fontWeight: 600 }}
            >
              View Full Cart
            </Button>
          </Stack>
        </Box>
      )}
    </Drawer>
  );
}
