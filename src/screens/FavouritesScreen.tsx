import React, { useMemo, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useFavorites } from '../hooks/useFavorites';
import { addToCart } from '../store/slices/cartSlice';
import ProductCard from '../components/ProductCard';
import { Product } from '../types/product';

export default function FavouritesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { items: products } = useAppSelector(state => state.products);
  const { favorites, handleToggleFavorite } = useFavorites();

  const favoriteProducts = useMemo(() => {
    return products.filter(product => favorites.includes(product.id));
  }, [products, favorites]);

  const handleAddToCart = useCallback((product: Product) => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    }));
  }, [dispatch]);

  const renderProduct = useCallback(({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('Details', { productId: item.id })}
      isFavorite={true}
      onToggleFavorite={() => handleToggleFavorite(item.id)}
      onAddToCart={() => handleAddToCart(item)}
    />
  ), [navigation, handleToggleFavorite, handleAddToCart]);

  const renderEmpty = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>♥</Text>
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptySubtitle}>Start adding products to your favorites!</Text>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => `fav-${item.id}`}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={favoriteProducts.length === 0 ? styles.emptyList : undefined}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 64,
    color: '#ddd',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
