"use client";

import { usePetFavorites } from "../categories/usePetFavorites";
import { petCategories } from "../pet-categories";
import { catalogProducts } from "../products/catalog";
import { useProductSelection } from "../products/product-selection";

export function useFavorites() {
  const { favorites: productIds } = useProductSelection();
  const { favorites: petNames } = usePetFavorites();
  const products = catalogProducts.filter(({ image }) => productIds.includes(image));
  const pets = petCategories.filter(({ name }) => petNames.includes(name));
  return { products, pets, count: products.length + pets.length };
}
