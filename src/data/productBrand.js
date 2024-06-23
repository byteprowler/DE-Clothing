import { SiNike } from "react-icons/si"
import { GiTripleScratches, GiFlowerEmblem, GiGreekSphinx } from 'react-icons/gi';
import { FaCrown } from "react-icons/fa6"
import { FaGem, FaTimes } from 'react-icons/fa';

export const Brands = {
    'Polo Shirt': <SiNike />,
    'Summer Dress': <FaCrown />,
    'Hoodie': <SiNike />,
    'Denim Jacket': <GiTripleScratches />,
    'Leather Jacket': <FaGem />,
    'Running Shorts': <FaTimes className='text-[#E34F26]' />,
    'Cargo Pants': <GiFlowerEmblem className='text-[#E34F26]' />,
    'Former Blazer': <GiGreekSphinx className='text-[#E34F26]' />,
}