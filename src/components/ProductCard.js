import { useCart } from "@/context/cartContext";
import { TbCurrencyNaira } from "react-icons/tb";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCartPlus, FaCartArrowDown } from "react-icons/fa6";
import { productIcons } from "@/data/productIcons";
import { Brands } from "@/data/productBrand";

const SpringModal = ({ isOpen, setIsOpen, product }) => {
  const { removeFromCart } = useCart();

  const handleRemoveFromCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(false)
    removeFromCart(product);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="bg-slate-900/20 backdrop-blur p-8 fixed inset-0 z-50 grid place-items-center overflow-y-scroll cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0, rotate: "12.5deg" }}
            animate={{ scale: 1, rotate: "0deg" }}
            exit={{ scale: 0, rotate: "0deg" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-yellow-600 to-orange-600 text-white p-6 rounded-lg w-full max-w-lg shadow-xl cursor-default relative overflow-hidden"
          >
            <FaCartArrowDown className="text-white/10 rotate-12 text-[250px] absolute z-0 -top-24 -left-24" />
            <div className="relative z-10">
              <div className="bg-white w-16 h-16 mb-2 rounded-full text-3xl text-indigo-600 grid place-items-center mx-auto">
                <FaCartArrowDown />
              </div>
              <h3 className="text-3xl font-bold text-center mb-2">
                {product.name}
              </h3>
              <p className="text-center mb-6">
                Product Added To Cart!
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleRemoveFromCart}
                  className="bg-transparent hover:bg-white/10 transition-colors text-white font-semibold w-full py-2 rounded"
                >
                  Nah, go back
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-white hover:opacity-90 transition-opacity text-yellow-600 font-semibold w-full py-2 rounded"
                >
                  Understood!
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SpringModalRem = ({ isRem, setIsRem, product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsRem(false);
    addToCart(product);
  };

  return (
    <AnimatePresence>
      {isRem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsRem(false)}
          className="bg-slate-900/20 backdrop-blur p-8 fixed inset-0 z-50 grid place-items-center overflow-y-scroll cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0, rotate: "12.5deg" }}
            animate={{ scale: 1, rotate: "0deg" }}
            exit={{ scale: 0, rotate: "0deg" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-yellow-600 to-orange-600 text-white p-6 rounded-lg w-full max-w-lg shadow-xl cursor-default relative overflow-hidden"
          >
            <FaCartArrowDown className="text-white/10 rotate-12 text-[250px] absolute z-0 -top-24 -left-24" />
            <div className="relative z-10">
              <div className="bg-white w-16 h-16 mb-2 rounded-full text-3xl text-indigo-600 grid place-items-center mx-auto">
                <FaCartArrowDown />
              </div>
              <h3 className="text-3xl font-bold text-center mb-2">
                Remove {product.name} from Cart
              </h3>
              <p className="text-center mb-6">
                are You sure you want to remove {product.name} from your Cart
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="bg-transparent hover:bg-white/10 transition-colors text-white font-semibold w-full py-2 rounded"
                >
                  Nah, go back
                </button>
                <button
                  onClick={() => setIsRem(false)}
                  className="bg-white hover:opacity-90 transition-opacity text-yellow-600 font-semibold w-full py-2 rounded"
                >
                  Understood!
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ProductCard({ product }) {
  const { addToCart, removeFromCart, cart } = useCart();
  const slug = product.name.toLowerCase().replace(/\s+/g, '-');
  const [isOpen, setIsOpen] = useState(false);
  const [isRem, setIsRem] = useState(false);
  const isInCart = cart && cart.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(true);
    addToCart(product);
  };

  const handleRemoveFromCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsRem(true);
    removeFromCart(product);
  };

  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-2xl cursor-pointer">
      <Link href={`/products/${slug}`}>
        <div>
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover"
            width={300}
            height={300}
          />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center mb-2">
          {productIcons[product.name] || null}
          <h2 className="text-xl font-semibold ml-2">{product.name}</h2>
        </div>
        <p className="text-gray-700 mb-2">{product.category}</p>
        <p className="text-gray-700 mb-2 flex items-center">
          <TbCurrencyNaira />
          {product.price.toFixed(2)}
        </p>
        <p className="text-gray-700 mb-2 flex text-center gap-2 items-center">
          Brand: {Brands[product.name] || null} {/* Ensure this is a string */}
        </p>
        <p className="text-gray-700 mb-2">Material: {product.material}</p>
        <p className="text-gray-700 mb-2">
          Rating: {product.rating} ({product.reviews} reviews)
        </p>
        <div className="flex space-x-2 mt-4">
          {product.colors.map((color, index) => (
            <span key={index} className="bg-gray-200 rounded-md px-2 py-1">
              {color}
            </span>
          ))}
        </div>
        <button
          className="flex text-center items-center align-middle object-center bg-yellow-500 p-4 rounded-md my-4"
          onClick={handleAddToCart}
          disabled={isInCart}
        >
          <span>
            <FaCartPlus />
          </span>
          <span className="ml-1">Add to Cart</span>
        </button>
        <SpringModal isOpen={isOpen} setIsOpen={setIsOpen} product={product} />
        <button
          className="flex text-center items-center align-middle object-center bg-red-500 p-4 rounded-md my-4"
          onClick={handleRemoveFromCart}
        >
          <span>
            <FaCartArrowDown />
          </span>
          <span className="ml-1">Remove from Cart</span>
        </button>
        <SpringModalRem isRem={isRem} setIsRem={setIsRem} product={product} />
      </div>
    </div>
  );
}
