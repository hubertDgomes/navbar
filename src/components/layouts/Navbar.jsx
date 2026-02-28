import React from 'react'
import Container from '../Container'
import Images from '../Images'
import logo1 from '../../assets/logo1.png'
import { MdArrowOutward } from "react-icons/md";
import ProductHover from './ProductHover';

const Navbar = () => {
  return (
    <>
      <Container className={"py-[20px]"}>
        <div className="flex justify-between items-center">
          <div className="">
            <Images src={logo1} />
          </div>
          <div className="font-google font-bold py-2 px-4 rounded-2xl bg-white/10 text-[12px]">
            <ul className='flex gap-x-6'>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              <div className="relative group">
                <li className='cursor-pointer'>PRODUCT</li>
                <div className="hidden  group-hover:block">
                  <ProductHover />
                </div>
              </div>
              
            </ul>
          </div>
          <div className="flex items-center justify-between gap-x-[15px] font-google font-bold text-[15px]">
            <button className='flex items-center'>Sign In <MdArrowOutward /></button>
            <button className='flex items-center px-3 py-1 bg-blue-600 rounded-2xl'>Sign Up <MdArrowOutward /></button>
          </div>
        </div>
      </Container>
    </>
  )
}

export default Navbar
