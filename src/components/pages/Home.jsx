import React, { useEffect, useState } from 'react';
import Container from '../Container';
import Image from '../Image';
import Logo from "/src/assets/logo.jpg"
import Product from '../Product';
import axios from 'axios';

const Home = () => {
    let [product ,setProduct]=useState([]);

     useEffect(()=>{
        async function viewData(){
          let data =await axios.get("https://dummyjson.com/products");
          setProduct(data.data.products);
          
        }
        viewData();
     },[])

  return (
    <>
      <section>
        <Container>
            <div className="flex items-center justify-between py-20 flex-wrap gap-y-3  ">

                      {
                        product.map((item)=>(
                          <div className="w-[24%]">
                               <Product id={item.id} productImg={item.thumbnail} productTitle={item.title} productDetails={item.description} productPrice={item.price} productDiscount={item.discountPercentage}/>
                          </div>
                        ))
                      }

                              
                
            </div>
                
        </Container>
      </section>
    </>
  )
}

export default Home
