import Image from 'next/image';
import { useCart } from '@/context/cartContext';
import { TbCurrencyNaira } from 'react-icons/tb';
import { FaTrash } from 'react-icons/fa6';

export default function Cart() {
  const { cartItems, removeFromCart, placeOrder } = useCart();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4">
          {cartItems.map((item, index) => (
            <div key={index} className="flex items-center border-b-2 hover:shadow-md p-4 rounded-md">
              <Image 
                src={item.image} 
                alt={item.name} 
                className="w-16 h-16 object-cover rounded-md" 
                width={64} 
                height={64} 
              />
              <div className="ml-4 flex-1">
                <h2 className="text-xl">{item.name}</h2>
                <h2 className="text-md">{item.color}</h2>
                <h2 className="text-md">{item.quantity}</h2>
                <p className="text-gray-700 flex items-center">
                  <TbCurrencyNaira />
                  {item.price.toFixed(2)*item.quantity}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <button 
                  className="text-white bg-red-500 hover:bg-red-600 p-2 rounded-md flex items-center mb-2"
                  onClick={() => removeFromCart(item)}
                >
                  <FaTrash className="mr-2" /> Remove
                </button>
                <button 
                className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-md">
                  Place Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
