import { useState } from 'react';
import type { OnChangeArgs, ProductInCart } from '../interfaces/interfaces';

export const useShoppingCart = () => {
   const [shoppingCart, setShoppingCart] = useState<{
      [key: string]: ProductInCart;
   }>({});

   const onProductCountChange = ({ count, product }: OnChangeArgs) => {
      // console.log(' product count change', { count }); // 1 o -1
      setShoppingCart(prev => {
         const currentProductCount = prev[product.id]?.count ?? 0;
         // el ?? es un operador de coalescencia nula, que devuelve el valor de la izquierda si no es null o undefined,
         // y el valor de la derecha en caso contrario. En este caso, si prev[product.id] es undefined, entonces currentProductCount será 0.
         const newCount = currentProductCount + count;

         if (newCount == 0) {
            const { [product.id]: toDelete, ...rest } = prev;
            return rest;
         }
         return { ...prev, [product.id]: { ...product, count: newCount } };
      });
   };
   return { shoppingCart, onProductCountChange };
};
