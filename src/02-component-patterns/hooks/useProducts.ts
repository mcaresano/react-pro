import { useState } from 'react';

export const useProducts = () => {
   const [counter, setCounter] = useState(0);
   const increaseBy = (value: number) => {
      if (counter + value < 0) return;
      setCounter(counter + value);
   };
   return {
      counter,
      increaseBy
   };
};
