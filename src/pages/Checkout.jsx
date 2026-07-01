import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Grid,
  TextField,
  Box,
  Divider,
  Stack,
  List,
  ListItem,
  ListItemText,
  Alert,
  IconButton,
  Avatar,
  useTheme,
  alpha
} from '@mui/material';
import {
  CheckCircleOutlined as SuccessIcon,
  CreditCard as CardIcon,
  LocalShipping as ShippingIcon,
  ShoppingBag as BagIcon,
  NavigateNext as NextIcon,
  NavigateBefore as PrevIcon
} from '@mui/icons-material';
import confetti from 'canvas-confetti';
import { useShop } from '../context/ShopContext';

const steps = ['Shipping Address', 'Payment Method', 'Review Order'];

export default function Checkout() {
  const navigate = useNavigate();
  const theme = useTheme();
  
  const {
    cart,
    clearCart,
    cartSubtotal,
    cartTax,
    shippingFee,
    cartTotal
  } = useShop();

  // Active step state
  const [activeStep, setActiveStep] = useState(0);

  // Form Fields State
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  // Validation States
  const [errorMsg, setErrorMsg] = useState('');
  const [orderId, setOrderId] = useState('');

  // Handle Form Change
  const handleShippingChange = (e) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  const handlePaymentChange = (e) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  // Stepper controllers
  const handleNext = () => {
    // Basic validation
    if (activeStep === 0) {
      const { firstName, lastName, email, address, city, state, zip } = shippingForm;
      if (!firstName || !lastName || !email || !address || !city || !state || !zip) {
        setErrorMsg('Please fill in all required shipping address fields.');
        return;
      }
      if (!email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
    }

    if (activeStep === 1) {
      const { cardName, cardNumber, expiry, cvv } = paymentForm;
      if (!cardName || !cardNumber || !expiry || !cvv) {
        setErrorMsg('Please fill in all payment card fields.');
        return;
      }
    }

    if (activeStep === steps.length - 1) {
      handlePlaceOrder();
      return;
    }

    setActiveStep((prevStep) => prevStep + 1);
    setErrorMsg('');
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    setErrorMsg('');
  };

  const handlePlaceOrder = () => {
    // Generate Random Order ID
    const randomId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randomId);
    
    // Save to user simulated purchase history
    const pastOrders = JSON.parse(localStorage.getItem('shopOrders') || '[]');
    const newOrder = {
      orderId: randomId,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size
      })),
      subtotal: cartSubtotal,
      tax: cartTax,
      shipping: shippingFee,
      total: cartTotal,
      shippingDetails: shippingForm
    };
    localStorage.setItem('shopOrders', JSON.stringify([newOrder, ...pastOrders]));

    // Confetti Effect
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#4f46e5', '#fbbf24', '#10b981', '#ec4899']
    });

    setActiveStep(steps.length);
    clearCart();
  };

  // Cart empty guard (except for success step)
  if (cart.length === 0 && activeStep < steps.length) {
    return (
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <BagIcon sx={{ fontSize: 72, color: 'text.disabled', mb: 2, opacity: 0.3 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Checkout is Unavailable
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Your shopping cart is currently empty. Add products to your cart before checking out.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/products')}>
          Go to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Title */}
      <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4, textAlign: 'center' }}>
        Secure Checkout
      </Typography>

      {/* Stepper */}
      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 6 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === steps.length ? (
        /* Success Screen */
        <Box sx={{ maxWidth: 640, mx: 'auto', textAlign: 'center', py: 5 }}>
          <SuccessIcon
            sx={{
              fontSize: 90,
              color: 'success.main',
              mb: 3.5,
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { transform: 'scale(1)', opacity: 0.9 },
                '50%': { transform: 'scale(1.08)', opacity: 1 },
                '100%': { transform: 'scale(1)', opacity: 0.9 }
              }
            }}
          />
          <Typography variant="h3" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2 }}>
            Thank You For Your Order!
          </Typography>
          <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 3 }}>
            Your order was placed successfully. A receipt has been sent to{' '}
            <strong>{shippingForm.email}</strong>.
          </Typography>

          <Paper variant="outlined" sx={{ p: 4, mb: 4, borderRadius: 3, bgcolor: 'background.neutral', textAlign: 'left' }}>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                  Order Number
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, mt: 0.5 }}>
                  {orderId}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                  Delivery Estimate
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, mt: 0.5 }}>
                  3-5 Business Days
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                  Shipping Address
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                  {shippingForm.firstName} {shippingForm.lastName}<br />
                  {shippingForm.address}<br />
                  {shippingForm.city}, {shippingForm.state} {shippingForm.zip}
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => navigate('/products')}
              sx={{ px: 4, py: 1.5 }}
            >
              Continue Shopping
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              onClick={() => navigate('/profile')}
              sx={{ px: 4, py: 1.5 }}
            >
              Track Order
            </Button>
          </Stack>
        </Box>
      ) : (
        /* Stepper Flow content split in Form and Summary */
        <Grid container spacing={5}>
          {/* Left Form Block */}
          <Grid item xs={12} md={7.5}>
            <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
              {errorMsg && (
                <Alert severity="error" sx={{ mb: 3.5 }}>
                  {errorMsg}
                </Alert>
              )}

              {/* STEP 1: SHIPPING ADDRESS */}
              {activeStep === 0 && (
                <Box>
                  <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center' }}>
                    <ShippingIcon sx={{ mr: 1.5, color: 'primary.main' }} />
                    Shipping Details
                  </Typography>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="firstName"
                        label="First Name"
                        value={shippingForm.firstName}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="lastName"
                        label="Last Name"
                        value={shippingForm.lastName}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        name="email"
                        label="Email Address"
                        type="email"
                        value={shippingForm.email}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        name="address"
                        label="Delivery Address"
                        value={shippingForm.address}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="city"
                        label="City"
                        value={shippingForm.city}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <TextField
                        required
                        name="state"
                        label="State / Province"
                        value={shippingForm.state}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <TextField
                        required
                        name="zip"
                        label="Zip Code"
                        value={shippingForm.zip}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        name="phone"
                        label="Phone Number"
                        value={shippingForm.phone}
                        onChange={handleShippingChange}
                        fullWidth
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* STEP 2: PAYMENT METHOD */}
              {activeStep === 1 && (
                <Box>
                  <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center' }}>
                    <CardIcon sx={{ mr: 1.5, color: 'primary.main' }} />
                    Credit Card Details
                  </Typography>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12}>
                      <TextField
                        required
                        name="cardName"
                        label="Name on Card"
                        placeholder="John Doe"
                        value={paymentForm.cardName}
                        onChange={handlePaymentChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        name="cardNumber"
                        label="Card Number"
                        placeholder="0000 0000 0000 0000"
                        value={paymentForm.cardNumber}
                        onChange={handlePaymentChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="expiry"
                        label="Expiry Date"
                        placeholder="MM/YY"
                        value={paymentForm.expiry}
                        onChange={handlePaymentChange}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="cvv"
                        label="CVV"
                        type="password"
                        placeholder="123"
                        value={paymentForm.cvv}
                        onChange={handlePaymentChange}
                        fullWidth
                      />
                    </Grid>
                  </Grid>
                  <Alert severity="info" sx={{ mt: 4, borderRadius: 2 }}>
                    This is a secure checkout simulation. Feel free to type mock numbers to proceed.
                  </Alert>
                </Box>
              )}

              {/* STEP 3: REVIEW & CONFIRM */}
              {activeStep === 2 && (
                <Box>
                  <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3 }}>
                    Confirm Shipping & Payment
                  </Typography>

                  <Grid container spacing={3.5}>
                    {/* Shipping info review */}
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                        Shipping To:
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.6 }}>
                        <strong>{shippingForm.firstName} {shippingForm.lastName}</strong><br />
                        {shippingForm.address}<br />
                        {shippingForm.city}, {shippingForm.state} {shippingForm.zip}<br />
                        Phone: {shippingForm.phone || 'N/A'}
                      </Typography>
                    </Grid>

                    {/* Payment review */}
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                        Payment Details:
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.6 }}>
                        Cardholder: <strong>{paymentForm.cardName}</strong><br />
                        Card Ending: **** **** **** {paymentForm.cardNumber.slice(-4) || '4242'}<br />
                        Expiry: {paymentForm.expiry}
                      </Typography>
                    </Grid>
                  </Grid>

                  <Alert severity="warning" sx={{ mt: 4, borderRadius: 2 }}>
                    Please review all items and totals before placing the order. By clicking "Place Order", your order will be simulated and completed.
                  </Alert>
                </Box>
              )}

              {/* Navigation Action Buttons */}
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 5 }}>
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  startIcon={<PrevIcon />}
                  variant="outlined"
                  sx={{ py: 1, px: 2.5 }}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  endIcon={activeStep === steps.length - 1 ? null : <NextIcon />}
                  sx={{
                    py: 1.2,
                    px: 3.5,
                    bgcolor: activeStep === steps.length - 1 ? 'success.main' : 'primary.main',
                    '&:hover': {
                      bgcolor: activeStep === steps.length - 1 ? 'success.dark' : 'primary.dark',
                    }
                  }}
                >
                  {activeStep === steps.length - 1 ? 'Place Order' : 'Next'}
                </Button>
              </Stack>
            </Paper>
          </Grid>

          {/* Right Summary Column */}
          <Grid item xs={12} md={4.5}>
            <Paper variant="outlined" sx={{ p: 3.5, borderRadius: 3, bgcolor: 'background.neutral' }}>
              <Typography variant="h6" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3 }}>
                Order Summary ({cart.reduce((sum, i) => sum + i.quantity, 0)})
              </Typography>

              {/* List of items */}
              <List disablePadding sx={{ maxHeight: 280, overflowY: 'auto', mb: 3 }}>
                {cart.map((item) => (
                  <React.Fragment key={`${item.product.id}-${item.color?.name || ''}-${item.size || ''}`}>
                    <ListItem sx={{ py: 1.5, px: 0 }}>
                      <Avatar
                        src={item.product.image}
                        variant="rounded"
                        sx={{ width: 44, height: 44, mr: 2, border: '1px solid', borderColor: 'divider' }}
                      />
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontWeight: 700, pr: 2 }}>
                            {item.product.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            Qty: {item.quantity} {item.color ? `| ${item.color.name}` : ''} {item.size ? `| Size: ${item.size}` : ''}
                          </Typography>
                        }
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </Typography>
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>

              {/* Total calculations block */}
              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${cartSubtotal.toFixed(2)}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Estimated Tax (8%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${cartTax.toFixed(2)}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Shipping Fee</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </Typography>
                </Stack>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
                    ${cartTotal.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
