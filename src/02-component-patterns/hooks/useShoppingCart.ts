import { useState } from 'react';
import type { OnChangeArgs, ProductInCart } from '../interfaces/interfaces';

export const useShoppingCart = () => {
   const [shoppingCart, setShoppingCart] = useState<{
      [key: string]: ProductInCart;
   }>({});

   const onProductCountChange = ({ count, product }: OnChangeArgs) => {
      // console.log(' product count change', { count }); // 1 o -1
      setShoppingCart(prev => {
         if (count == 0) {
            const { [product.id]: toDelete, ...rest } = prev;
            return rest;
         }
         return { ...prev, [product.id]: { ...product, count: count } };
      });
   };
   return { shoppingCart, onProductCountChange };
};
