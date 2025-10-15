import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchCategoriesSuccess,
  setSelectedCategory,
  setCurrentPage,
} from '../redux/slices/productsSlice';
import { productsService } from '../services/productsService';

const ITEMS_PER_PAGE = 12; // 4x3 grid

const Home = () => {
  const dispatch = useDispatch();
  const { items, categories, selectedCategory, currentPage, totalProducts, loading, error } = 
    useSelector((state) => state.products);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await productsService.getAllCategories();
        dispatch(fetchCategoriesSuccess(categoriesData));
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    loadCategories();
  }, [dispatch]);

  useEffect(() => {
    const loadProducts = async () => {
      dispatch(fetchProductsStart());
      try {
        const skip = (currentPage - 1) * ITEMS_PER_PAGE;
        let data;
        
        if (selectedCategory === 'all') {
          data = await productsService.getAllProducts(ITEMS_PER_PAGE, skip);
        } else {
          data = await productsService.getProductsByCategory(selectedCategory, ITEMS_PER_PAGE, skip);
        }
        
        dispatch(fetchProductsSuccess(data));
      } catch (error) {
        dispatch(fetchProductsFailure(error.message || 'Failed to fetch products'));
      }
    };

    loadProducts();
  }, [dispatch, selectedCategory, currentPage]);

  const handleCategoryChange = (event) => {
    dispatch(setSelectedCategory(event.target.value));
  };

  const handlePageChange = (event, value) => {
    dispatch(setCurrentPage(value));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(totalProducts / ITEMS_PER_PAGE);

  return (
    <Container 
      maxWidth="xl" 
      sx={{ 
        py: 4,
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Typography 
        variant="h4" 
        component="h1" 
        gutterBottom 
        align="center"
        sx={{ 
          mb: 3, 
          fontWeight: 700,
          color: '#1f2937',
        }}
      >
        Our Products
      </Typography>

      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
        <FormControl sx={{ minWidth: 300 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Category"
            onChange={handleCategoryChange}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map((category) => {
              const displayName = category.replace(/-/g, ' ').charAt(0).toUpperCase() + 
                                  category.replace(/-/g, ' ').slice(1);
              
              return (
                <MenuItem key={category} value={category}>
                  {displayName}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <>
          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 3,
            mb: 4,
          }}>
            {items.map((product) => (
              <Box key={product.id}>
                <ProductCard product={product} />
              </Box>
            ))}
          </Box>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}

      {!loading && !error && items.length === 0 && (
        <Typography 
          variant="h6" 
          align="center" 
          sx={{ 
            mt: 4,
            color: '#4a5568',
            fontWeight: 500,
          }}
        >
          No products found
        </Typography>
      )}
    </Container>
  );
};

export default Home;
