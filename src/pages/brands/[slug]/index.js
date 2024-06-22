import { useRouter } from 'next/router';
import { clothingProducts } from '@/data/product';
import Image from 'next/image';
import { TbCurrencyNaira } from "react-icons/tb";
import { FaCartPlus } from "react-icons/fa6";
import { useCart } from '@/context/cartContext';

export default function ProductPage() {
  const router = useRouter();
  const { slug } = router.query;

  const product = clothingProducts.find(p => p.name.toLowerCase().replace(/\s+/g, '-') === slug);
  
  const { addToCart } = useCart();

  if (!product) {
    return <div>Product not found</div>;
  }


  return (
    <div>
      
    </div>
  );
}
