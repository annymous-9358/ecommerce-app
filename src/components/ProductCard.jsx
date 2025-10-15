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

  return (
    <>
      <Card sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        }
      }}>
        <Box sx={{ 
          height: 180, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
          padding: 1.5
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
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column',
          padding: '12px !important'
        }}>
          <Typography gutterBottom variant="body1" component="h2" sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            height: '2.8em',
            fontSize: '0.9rem',
            fontWeight: 600,
            lineHeight: 1.4,
            mb: 1
          }}>
            {product.title}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            mb: 1.5,
            height: '2.8em',
            lineHeight: 1.4,
            fontSize: '0.75rem'
          }}>
            {product.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Rating value={product.rating} precision={0.1} size="small" readOnly />
            <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
              ({product.rating.toFixed(1)})
            </Typography>
          </Box>

          <Box sx={{ mt: 'auto' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                ${product.price.toFixed(2)}
              </Typography>
              {product.discountPercentage > 0 && (
                <Box sx={{ 
                  backgroundColor: 'error.main', 
                  color: 'white', 
                  px: 0.75, 
                  py: 0.25, 
                  borderRadius: 0.5
                }}>
                  <Typography variant="caption" sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}>
                    -{product.discountPercentage.toFixed(0)}%
                  </Typography>
                </Box>
              )}
            </Box>

            <Button
              fullWidth
              variant="contained"
              startIcon={<ShoppingCart />}
              onClick={handleAddToCart}
              size="small"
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
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Product added to cart!
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;
