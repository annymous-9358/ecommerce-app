import api from './api';

export const productsService = {
  getAllProducts: async (limit = 12, skip = 0) => {
    try {
      const response = await api.get(`/products?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch products' };
    }
  },

  getProductsByCategory: async (category, limit = 12, skip = 0) => {
    try {
      const response = await api.get(`/products/category/${category}?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch products by category' };
    }
  },

  getAllCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      const categories = response.data;
      
      if (Array.isArray(categories) && categories.length > 0) {
        if (typeof categories[0] === 'string') {
          return categories;
        } else if (categories[0].slug) {
          return categories.map(cat => cat.slug);
        }
      }
      
      return categories;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch categories' };
    }
  },
};
