import { CSSProperties, useContext } from 'react';
import styles from '../styles/styles.module.css';
import noImage from '../assets/no-image.jpg';
import { ProductContextProps } from '../interfaces/interfaces';
import { ProductContext } from './ProductCard';

export interface Props {
   img?: string;
   className?: string;
   style?: CSSProperties;
}

export const ProductImage = ({ img = '', className, style }: Props) => {
   const { product } = useContext<ProductContextProps>(ProductContext);
   let imgToShow = img ? img : product.img ? product.img : noImage;

   return (
      <img
         className={`${styles.productImg} ${className || ''}`}
         src={imgToShow}
         alt="Product Image"
         style={style}
      />
   );
};
