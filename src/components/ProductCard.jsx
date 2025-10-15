import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Rating,
  Snackbar,
  Alert,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { addToCart } from '../redux/slices/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  // Limit description to 10 words
  const getShortDescription = (text) => {
    const words = text.split(' ');
    if (words.length <= 10) return text;
    return words.slice(0, 10).join(' ') + '...';
  };

  return (
    <>
      <Card sx={{ 
        height: '100%',
        minHeight: 420,
        width: '100%',
        display: 'flex', 
        flexDirection: 'column',
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        }
      }}>
        <Box sx={{ 
          height: 200, 
          width: '100%',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#f9fafb',
          padding: 2,
          borderRadius: '12px 12px 0 0',
          overflow: 'hidden',
          flexShrink: 0,
        }}>
          <CardMedia
            component="img"
            image={product.thumbnail}
            alt={product.title}
            sx={{ 
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
            }}
          />
        </Box>
        <CardContent sx={{ 
          flex: 1,
          display: 'flex', 
          flexDirection: 'column',
          padding: '16px !important',
          minHeight: 220,
        }}>
          <Typography variant="h6" component="h2" sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            height: '3em',
            fontSize: '0.95rem',
            fontWeight: 600,
            lineHeight: 1.5,
            mb: 1,
            color: '#1f2937',
          }}>
            {product.title}
          </Typography>
          
          <Typography variant="body2" sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            mb: 1,
            height: '2.5em',
            lineHeight: 1.25,
            fontSize: '0.875rem',
            color: '#6b7280',
          }}>
            {getShortDescription(product.description)}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, height: '24px' }}>
            <Rating 
              value={product.rating} 
              precision={0.1} 
              size="small" 
              readOnly 
              sx={{
                '& .MuiRating-iconFilled': {
                  color: '#fbbf24',
                },
              }}
            />
            <Typography variant="caption" sx={{ ml: 1, color: '#6b7280', fontWeight: 500 }}>
              ({product.rating.toFixed(1)})
            </Typography>
          </Box>

          <Box sx={{ mt: 'auto', pt: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, height: '32px' }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 700,
                color: '#3b82f6',
                fontSize: '1.125rem',
              }}>
                ${product.price.toFixed(2)}
              </Typography>
              {product.discountPercentage > 0 && (
                <Box sx={{ 
                  backgroundColor: '#ef4444', 
                  color: 'white', 
                  px: 1, 
                  py: 0.5, 
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                }}>
                  -{product.discountPercentage.toFixed(0)}%
                </Box>
              )}
            </Box>

            <Button
              fullWidth
              variant="contained"
              startIcon={<ShoppingCart />}
              onClick={handleAddToCart}
              sx={{
                py: 1,
                fontWeight: 600,
                height: '40px',
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          Product added to cart!
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;
