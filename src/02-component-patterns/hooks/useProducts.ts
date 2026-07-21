import { useEffect, useRef, useState } from 'react';
import { OnChangeArgs, Product } from '../interfaces/interfaces';

interface useProductsArgs {
   product: Product;
   onChange?: (args: OnChangeArgs) => void;
   value?: number;
}

export const useProducts = ({
   product,
   onChange,
   value = 0
}: useProductsArgs) => {
   const [counter, setCounter] = useState(value);

   /* el useRef es para mantener el valor de onChange entre renders, y no se pierda la referencia, 
   y no se rendereze el componente cada vez que se llame a onChange, ya que onChange es una función que se pasa como prop*/
   const isControlled = useRef(!!onChange); // el !! convierte onChange a booleano

   const increaseBy = (value: number) => {
      if (isControlled.current) {
         return onChange!({ count: value, product });
      }

      const newValue = Math.max(counter + value, 0);
      if (counter + value < 0) return;
      setCounter(newValue);
      onChange && onChange({ count: newValue, product });
   };

   useEffect(() => {
      setCounter(value);
   }, [value]);

   return {
      counter,
      increaseBy
   };
};
