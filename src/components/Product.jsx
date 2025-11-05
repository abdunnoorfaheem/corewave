import React from 'react'
import Image from './Image'
import { Link } from 'react-router-dom'

const Product = ({id,productImg,productTitle,productDetails,productPrice,productDiscount}) => {
  return (
    <>
      <div className=" px-5 py-3 shadow-2xl rounded-3xl border border-gray-200">
                    <div className="">
                        <div className="text-center">
                            <Image imgSrc={productImg} className={""}/>
                        </div>
                        <div className="">
                            <h3 className='text-xl font-medium pb-3'>{productTitle}</h3>
                            <p className='pb-3 text-gray-600'>{productDetails}</p>
                        </div>
                        <div className="flex justify-between pb-3">
                            <h3 className='font-medium text-green-500'>Price:{productPrice}$</h3>
                            <h3 className='font-medium text-red-500'>Discount:{productDiscount}%</h3>
                        </div>
                        <div className="">
                            <button className='bg-amber-200  px-5 py-2 rounded-2xl font-medium cursor-pointer w-full'><Link to={`/product/${id}`}>View Product</Link></button>
                        </div>
                    </div>
                </div>
    </>
  )
}

export default Product
