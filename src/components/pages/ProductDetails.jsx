import React from 'react';
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Container from '../Container';
import Image from '../Image';

const ProductDetails = () => {
      const { id } = useParams();
  const [product, setProduct] = useState();

  useEffect(() => {
    async function getProduct() {
      let data = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(data.data);
    }
    getProduct();
  }, [id]);

  if (!product) {
    return <h2 className="text-center py-20 text-3xl">Loading...</h2>;
  }
  return (
    <>
          <Container className={"py-10"}>
      <div className="flex gap-8">
        <Image
          imgSrc={product.thumbnail}
          
          className={"w-96 h-96 object-cover rounded-xl shadow-md"}
        />
        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-600 my-3 w-[60%]">{product.description}</p>
          <p className="text-lg font-semibold text-green-500">
            Price: ${product.price}
          </p>
          <p className="text-red-700">Discount: {product.discountPercentage}%</p>
          <p className="text-sm text-gray-500 mt-2">Brand: {product.brand}</p>
          <p className="text-sm text-gray-500">Category: {product.category}</p>
        </div>
      </div>
    </Container>
    </>
  )
}

export default ProductDetails
