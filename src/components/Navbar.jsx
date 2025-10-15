import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
} from '@mui/material';
import { ShoppingCart, Logout } from '@mui/icons-material';
import { logout } from '../redux/slices/authSlice';
import { selectCartItemCount } from '../redux/slices/cartSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItemCount = useSelector(selectCartItemCount);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleCartClick = () => {
    navigate('/checkout');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <AppBar 
      position="sticky"
      elevation={0}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ 
            flexGrow: 1, 
            cursor: 'pointer',
            fontWeight: 700,
            color: '#3b82f6',
            '&:hover': {
              color: '#2563eb',
            },
          }}
          onClick={handleHomeClick}
        >
          E-Commerce Store
        </Typography>

        {isAuthenticated && user && (
          <Typography 
            variant="body2" 
            sx={{ 
              mr: 2,
              color: '#6b7280',
              fontWeight: 500,
            }}
          >
            Welcome, {user.firstName || user.username}!
          </Typography>
        )}

        {isAuthenticated && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton 
              onClick={handleCartClick}
              sx={{
                color: '#3b82f6',
                '&:hover': {
                  backgroundColor: '#eff6ff',
                },
              }}
            >
              <Badge 
                badgeContent={cartItemCount} 
                color="error"
              >
                <ShoppingCart />
              </Badge>
            </IconButton>

            <Button
              startIcon={<Logout />}
              onClick={handleLogout}
              variant="outlined"
              size="small"
              sx={{
                borderColor: '#e5e7eb',
                color: '#6b7280',
                '&:hover': {
                  borderColor: '#ef4444',
                  color: '#ef4444',
                  backgroundColor: '#fef2f2',
                },
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
