import { useRouter } from 'next/router';
import { clothingbrandss } from '@/data/brands';
import Image from 'next/image';
import { TbCurrencyNaira } from "react-icons/tb";
import { FaCartPlus } from "react-icons/fa6";
import { useCart } from '@/context/cartContext';
import { Brands } from '@/data/brandsBrand';
import { clothingProducts } from '@/data/product';

export default function BrandsPage({ brands }) {
  const router = useRouter();
  const { addToCart } = useCart();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!brands) {
    return <div>brands not found</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col items-center">
        <Image src={brands.image} alt={brands.name} width={300} height={300} className="w-full h-64 object-cover container" />
        <h1 className="text-3xl font-bold mt-4">{brands.name}</h1>
        <div className="text-gray-700 mb-2 flex items-center">
          <TbCurrencyNaira />
          {brands.price.toFixed(2)}
        </div>
        <p className="text-gray-700 mb-4">{brands.description}</p>
        <p className="text-gray-700 mb-2 flex text-center gap-2 items-center">
          Brand: {Brands[brands.name]}
        </p>
        <p className="text-gray-700 mb-2">Material: {brands.material}</p>
        <p className="text-gray-700 mb-2">
          Rating: {brands.rating} ({brands.reviews} reviews)
        </p>
        <div className="mt-4">
          <h3 className="text-sm font-medium">Available Sizes:</h3>
          <div className="flex gap-2">
            {brands.sizes.map((size, index) => (
              <span key={index} className="px-2 py-1 bg-gray-200 rounded-md">
                {size}
              </span>
            ))}
          </div>
        </div>
        <div className="flex space-x-2 mt-4">
          {brands.colors.map((color, index) => (
            <span key={index} className="bg-gray-200 rounded-md px-2 py-1">
              {color}
            </span>
          ))}
        </div>
        <button
          className="flex text-center items-center align-middle object-center bg-yellow-500 p-4 rounded-md my-4"
          onClick={() => addToCart(brands)}
        >
          <span>
            <FaCartPlus />
          </span>
          <span className="ml-1">Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = clothingProducts.map(brands => ({
    params: { slug: brands.name.toLowerCase().replace(/\s+/g, '-') }
  }));

  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const brands = clothingProducts.find(b => b.name.toLowerCase().replace(/\s+/g, '-') === params.slug);

  return { props: { brands } };
}
