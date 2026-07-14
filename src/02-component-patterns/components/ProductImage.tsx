import { useContext } from 'react';
import styles from '../styles/styles.module.css';
import noImage from '../assets/no-image.jpg';
import { ProductContextProps } from '../interfaces/interfaces';
import { ProductContext } from './ProductCard';

export const ProductImage = ({ img = '' }: { img?: string }) => {
   const { product } = useContext<ProductContextProps>(ProductContext);
   let imgToShow = img ? img : product.img ? product.img : noImage;

   return (
      <img className={styles.productImg} src={imgToShow} alt="Product Image" />
   );
};
