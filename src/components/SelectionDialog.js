import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function SelectionDialog({ isOpen, setIsOpen, product, addToCart }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart({ ...product, selectedColor, selectedSize, quantity });
    setIsOpen(false);
  };

  // Function to get the correct image URL based on selected color
  const getImageUrl = (color) => {
    switch (color) {
      case 'blue':
        return product.altcolor1; // Replace with actual path
      case 'white':
        return product.altcolor1; // Replace with actual path
      default:
        return product.image;
    }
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
            className="bg-gradient-to-br from-yellow-600 to-orange-600 text-white p-6 rounded-lg w-full max-w-lg shadow-xl cursor-default relative overflow-hidden flex flex-col"
          >
            <h3 className="text-3xl font-bold text-center mb-2">
              {product.name}
            </h3>
            <h2 className=" text-2xl font-semibold text-center mb-2">
                {product.price}₪
            </h2>
            <div className="flex flex-row">
              <div className="overflow-hidden flex-col flex-1 mr-4 rounded-md">
                {/* Dynamically render Image based on selectedColor */}
                <Image
                  src={product.image}
                  width={100}
                  height={64}
                  className="bg-contain w-full h-52"
                  alt=""
                />
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <div className="block mb-1">Color</div>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full p-2 rounded bg-white text-black"
                  >
                    {product.colors.map((color, index) => (
                      <option className="text-black" key={index} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1">Size</label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full p-2 rounded text-black"
                  >
                    {product.sizes.map((size, index) => (
                      <option className="text-black" key={index} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    min="1"
                    className="w-full p-2 rounded text-black"
                    />
                </div>
                <button
                  onClick={handleAddToCart}
                  className="bg-white hover:opacity-90 transition-opacity text-yellow-600 font-semibold w-full py-2 rounded"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
