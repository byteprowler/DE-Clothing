import { FaFacebook, FaInstagram, FaWhatsapp, FaSnapchat } from 'react-icons/fa6'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-yellow-600 lg:h-[60vh] flex flex-row xl:flex-row sm:flex-row justify-between space-x-5 p-6 leading-[45px] sm:h-auto text-white py-10">
      <div>
        <h2 className='font-extrabold'>Get Support</h2>
        <h4>Help Center</h4>
        <h4>Live Chat</h4>
        <h4>Check Order Status</h4>
        <h4>Refunds</h4>
      </div>
      <div>
        <h2 className='font-extrabold'>Get Support</h2>
        <h4>Help Center</h4>
        <h4>Live Chat</h4>
        <h4>Check Order Status</h4>
        <h4>Refunds</h4>
      </div>
      <div>
        <h2 className='font-extrabold'>Get Support</h2>
        <h4>Help Center</h4>
        <h4>Live Chat</h4>
        <h4>Check Order Status</h4>
        <h4>Refunds</h4>
      </div>
      <div>
        <h2 className='font-extrabold'>Get Support</h2>
        <h4>Help Center</h4>
        <h4>Live Chat</h4>
        <h4>Check Order Status</h4>
        <h4>Refunds</h4>
      </div>
      {/* <div className="container mx-auto px-4 flex flex-wrap justify-between">
        <div className="w-full md:w-1/4 mb-6 md:mb-0">
          <h4 className="text-lg font-bold mb-4">De Clothings</h4>
          <p>Clothing at its Peak.</p>
        </div>
        <div className="w-full md:w-1/4 mb-6 md:mb-0">
          <h4 className="text-lg font-bold mb-4">Customer Service</h4>
          <div>
          <Link href="#" className="hover:underline"><div className="mb-2">Help Center</div></Link>
            <div className="mb-2"><Link href="#" className="hover:underline">Returns</Link></div>
            <div className="mb-2"><Link href="#" className="hover:underline">Shipping</Link></div>
            <div className="mb-2"><Link href="#" className="hover:underline">Track Order</Link></div>
          </div>
        </div>
        <div className="w-full md:w-1/4 mb-6 md:mb-0">
          <h4 className="text-lg font-bold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <div><Link href="#" className="hover:text-blue-600"><FaFacebook /></Link></div>
            <div><Link href="https://wa.me/2349110136440" className="hover:text-green-700"><FaWhatsapp /></Link></div>
            <div><Link href="#" className="hover:text-red-600"><FaSnapchat /></Link></div>
            <div><Link href="https://www.instagram.com/threadsbyde?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="hover:text-pink-600"><FaInstagram /></Link></div>
          </div>
        </div>
        <div className="w-full md:w-1/4 mb-6 md:mb-0">
          <h4 className="text-lg font-bold mb-4">Newsletter</h4>
          <p>Sign up for the latest updates and offers</p>
          <div className="mt-4">
            <input type="email" placeholder="Enter your email" required className="w-full p-2 rounded-md text-gray-900 mb-2" />
            <span className=' flex items-center'>
            <input type='checkbox' className=' rounded-lg' placeholder='Agree' required /><span className='ml-1'>Agree</span>
            </span>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center bottom-0 text-gray-500">
        <p>&copy; 2024 De Clothings. All rights reserved.</p>
      </div> */}
    </footer>
  )
}
