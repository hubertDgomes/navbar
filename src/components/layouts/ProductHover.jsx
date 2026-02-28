import React from 'react'
import { motion } from "motion/react"
const ProductHover = () => {
    return (
        <>
            <motion.div
                initial={{ scale: 2 }}
                whileInView={{ scale: 1 }}
                transition={{
                    duration: 0.3
                }}
                className="flex gap-x-[10px] absolute top-5 -left-44">
                <div className="p-5  w-[173px] bg-[#161616] rounded-2xl">
                    <h1 className='font-google text-[24px] font-bold mb-[50px]'>Prevent</h1>
                    <p className='font-light mb-[50px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem maxime placeat magnam.</p>
                    <div className="text-right">
                        <button className=''>Learn More</button>
                    </div>
                </div>
                <div className="p-5  w-[173px] bg-[#161616] rounded-2xl">
                    <h1 className='font-google text-[24px] font-bold mb-[50px]'>Prevent</h1>
                    <p className='font-light mb-[50px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem maxime placeat magnam.</p>
                    <div className="text-right">
                        <button className=''>Learn More</button>
                    </div>
                </div>
                <div className="p-5  w-[173px] bg-[#161616] rounded-2xl">
                    <h1 className='font-google text-[24px] font-bold mb-[50px]'>Prevent</h1>
                    <p className='font-light mb-[50px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem maxime placeat magnam.</p>
                    <div className="text-right">
                        <button className=''>Learn More</button>
                    </div>
                </div>
                <div className="p-5  w-[173px] bg-[#161616] rounded-2xl">
                    <h1 className='font-google text-[24px] font-bold mb-[50px]'>Prevent</h1>
                    <p className='font-light mb-[50px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem maxime placeat magnam.</p>
                    <div className="text-right">
                        <button className=''>Learn More</button>
                    </div>
                </div>
                <div className="p-5  w-[173px] bg-[#161616] rounded-2xl">
                    <h1 className='font-google text-[24px] font-bold mb-[50px]'>Prevent</h1>
                    <p className='font-light mb-[50px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem maxime placeat magnam.</p>
                    <div className="text-right">
                        <button className=''>Learn More</button>
                    </div>
                </div>
                
            </motion.div>
        </>
    )
}

export default ProductHover
