import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: () => void;
}

const ProductCard = memo(({ product, onPress, isFavorite, onToggleFavorite, onAddToCart }: ProductCardProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.content}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>★ {product.rating.rate.toFixed(1)}</Text>
          <Text style={styles.ratingCount}>({product.rating.count})</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={styles.actions}>
            <TouchableOpacity 
              style={styles.cartButton}
              onPress={onAddToCart}
              activeOpacity={0.7}
            >
              <Text style={styles.cartButtonText}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={onToggleFavorite} 
              style={[styles.favoriteButton, isFavorite && styles.favoriteActive]}
              activeOpacity={0.6}
            >
              <Text style={[styles.heart, { color: isFavorite ? '#fff' : '#ff6b35' }]}>♥</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 11,
    color: '#6c757d',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    lineHeight: 20,
    marginTop: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontSize: 14,
    color: '#ffc107',
    fontWeight: '600',
  },
  ratingCount: {
    fontSize: 12,
    color: '#6c757d',
    marginLeft: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28a745',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ff6b35',
    backgroundColor: '#fff',
  },
  favoriteActive: {
    backgroundColor: '#ff6b35',
  },
  heart: {
    fontSize: 16,
  },
});

export default ProductCard;