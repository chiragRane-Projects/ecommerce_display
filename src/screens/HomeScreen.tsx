import React, { useEffect, useMemo, useCallback, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useAppLifecycle } from '../hooks/useAppLifecycle';
import { useFavorites } from '../hooks/useFavorites';
import { loadProducts, setSearchQuery } from '../store/slices/productsSlice';
import { loadFavorites } from '../store/slices/favoritesSlice';
import { addToCart } from '../store/slices/cartSlice';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { Product } from '../types/product';

const CATEGORIES = ['all', 'electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing'];

export default function HomeScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { items, loading, error, searchQuery, hasMore } = useAppSelector(state => state.products);
  const cartItems = useAppSelector(state => state.cart.items);
  const { favorites, handleToggleFavorite } = useFavorites();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    let products = items;
    
    if (selectedCategory !== 'all') {
      products = products.filter(product => product.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      products = products.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }
    
    return products;
  }, [items, searchQuery, selectedCategory]);

  useEffect(() => {
    dispatch(loadFavorites());
    dispatch(loadProducts({ page: 0, reset: true }));
  }, [dispatch]);

  useAppLifecycle(
    () => dispatch(loadFavorites()),
    () => {}
  );

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore && !searchQuery.trim() && selectedCategory === 'all') {
      const nextPage = Math.floor(items.length / 10);
      dispatch(loadProducts({ page: nextPage }));
    }
  }, [dispatch, loading, hasMore, searchQuery, items.length, selectedCategory]);

  const handleAddToCart = useCallback((product: Product) => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    }));
  }, [dispatch]);

  const renderProduct = useCallback(({ item, index }: { item: Product; index: number }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('Details', { productId: item.id })}
      isFavorite={favorites.includes(item.id)}
      onToggleFavorite={() => handleToggleFavorite(item.id)}
      onAddToCart={() => handleAddToCart(item)}
    />
  ), [navigation, favorites, handleToggleFavorite, handleAddToCart]);

  const renderCategory = useCallback(({ item }: { item: string }) => (
    <TouchableOpacity
      style={[styles.categoryButton, selectedCategory === item && styles.selectedCategory]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[styles.categoryText, selectedCategory === item && styles.selectedCategoryText]}>
        {item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
      </Text>
    </TouchableOpacity>
  ), [selectedCategory]);

  const renderFooter = useCallback(() => {
    if (!loading || searchQuery.trim() || selectedCategory !== 'all') return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }, [loading, searchQuery, selectedCategory]);

  const renderHeader = useCallback(() => (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>Shop</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.cartButton}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartButtonText}>🛒 {cartItemsCount}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.favButton}
            onPress={() => navigation.navigate('Favorites')}
          >
            <Text style={styles.favButtonText}>♥ {favorites.length}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <SearchBar
        value={searchQuery}
        onChangeText={(text) => dispatch(setSearchQuery(text))}
      />
      <View style={styles.categoriesContainer}>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>
      <Text style={styles.resultsText}>
        {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
      </Text>
    </View>
  ), [navigation, cartItemsCount, favorites.length, searchQuery, dispatch, renderCategory, filteredProducts.length]);

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => dispatch(loadProducts({ page: 0, reset: true }))}
        >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item, index) => `product-${item.id}-${index}`}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  favButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  favButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  categoriesContainer: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  selectedCategory: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  resultsText: {
    fontSize: 14,
    color: '#6c757d',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
