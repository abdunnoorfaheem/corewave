import React from 'react';
import Container from '../Container';
import Image from '../Image';
import Logo from "/src/assets/logo.jpg"
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
     <section>
        <Container>
            <div className="md:flex justify-between items-center py-5 ">
                <div className="">
                    <Image imgSrc={Logo} className={"h-12 w-20 rounded-4xl"}/>
                </div>
                <div className="">
                    <ul className='flex items-center gap-x-5 font-semibold'>
                        <li><Link to={"/"}>Home</Link></li>
                        <li><Link to={""}>Product</Link></li>
                        <li><Link to={""}>Service</Link></li>
                    </ul>
                </div>
                <div className="">
                    <button className='bg-amber-100 px-5 py-2 rounded-2xl font-medium cursor-pointer'>Click</button>
                </div>
            </div>
        </Container>
     </section>
    </>
  )
}

export default Header
