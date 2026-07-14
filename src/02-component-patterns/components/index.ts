import { ProductCardHOCProps } from '../interfaces/interfaces';
import { ProductButtons } from './ProductButtons';
import { ProductCard as ProductCardHOC } from './ProductCard';
import { ProductImage } from './ProductImage';
import { ProductTitle } from './ProductTitle';
export { ProductButtons } from './ProductButtons';
export { ProductImage } from './ProductImage';
export { ProductTitle } from './ProductTitle';

/* aca utilizamos un HOC(Higher-Order Component) que es un patrón de React que consiste en una función que recibe un componente
y devuelve otro componente con funcionalidades adicionales.
 En este caso el ProductCardHOC es un HOC que recibe un componente y le agrega funcionalidad de contexto,
 para poder utilizar el contexto en los componentes hijos, y luego utilizamos Object.assign para agregarle
 las propiedades Image, Title y Buttons al componente ProductCardHOC,
 para poder utilizarlas como componentes hijos del ProductCardHOC.*/

export const ProductCard: ProductCardHOCProps = Object.assign(ProductCardHOC, {
   Image: ProductImage,
   Title: ProductTitle,
   Buttons: ProductButtons
});
export default ProductCard;
