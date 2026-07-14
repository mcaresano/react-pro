import styles from '../styles/styles.module.css';
import { useContext } from 'react';
import { ProductContextProps } from '../interfaces/interfaces';
import { ProductContext } from './ProductCard';

export const ProductTitle = ({ title }: { title?: string }) => {
   const { product } = useContext<ProductContextProps>(ProductContext);
   return (
      <span className={styles.productDescription}>
         {title ? title : product.title}
      </span>
   );
};
