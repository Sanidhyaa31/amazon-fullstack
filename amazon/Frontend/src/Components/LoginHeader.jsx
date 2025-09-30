import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import img1 from '../assests/Minutes.jpg';
import img2 from '../assests/Mobile.jpg';
import img3 from '../assests/Fashion.jpg';
import img4 from '../assests/Electronics.jpg';
import img5 from '../assests/Furniture.jpg';
import img6 from '../assests/Tv.jpg';
import img7 from '../assests/Flight.jpg';
import img8 from '../assests/Food.jpg';
import img9 from '../assests/Grocery.jpg';
import img10 from '../assests/Flip.jpg';
function LoginHeader() {
    const navigate=useNavigate();
    
  
     
  

    
  return (
    <>
    <header>
    
     <ul>
      <div className="flex gap-10 ">
            <img src={img10} />
            <input type="text" placeholder="Search for Products, Brands and More" className="m-auto w-80"/>
        
          </div>
        <div className=" flex gap-4 items-center text-center m-auto bg-red-100 w-100 h-100  text-lg">
          
                <div className=" flex gap-4 mt-10 m-auto overflow-hidden">
                   <div className="flex flex-col items-center">
                     <img src={img1} alt="pcs" className="w-20 h-20" />
                     <a href="/Minutes" target="_blank" className="mt-2">Minutes</a>
                    </div>

                    <div className="flex flex-col items-center">
                     <img src={img2} alt="pcs" className="w-20 h-20" />
                     <Link to='/Mobiles and Tablets' className="mt-2">Mobiles and Tablets</Link>
                    </div>

                  <div className="flex flex-col items-center">
                   <img src={img3} alt="pcs" className="w-20 h-20" />
                    <Link to='/Fashion' className="mt-2">Fashion</Link>
                  </div>
  



                <div className="flex flex-col items-center">
                 <img src={img4} alt="pcs" className="w-20 h-20"/>
                 <Link to ='/Electronics' className="mt-2">Electronics</Link>
                </div>

                <div className="flex flex-col items-center">
                  <img src={img5} alt="pcs" className="w-20 h-20"/>
                  <Link to ='/Home and Furniture' className="mt-2">Home and Furniture</Link>
                </div>

                <div className="flex flex-col items-center">
                  <img src={img6} alt="pcs" className="w-20 h-20"/>
                  <Link to ='/Tv and Appliances'className="mt-2">Tv and Appliances</Link>
                </div>

                <div className="flex flex-col items-center">
                  <img src={img7} alt="pcs" className="w-20 h-20"/>
                  <Link to ='/Flight Bookings' className="mt-2">Flight Bookings</Link>
                </div>

                <div className="flex flex-col items-center">
                 <img src={img8} alt="pcs" className="w-20 h-20"/>
                  
                  <Link to ='/Beauty' className="mt-2">Beauty</Link>
                </div>

                <div className="flex flex-col items-center">
                  <img src={img9} alt="pcs" className="w-20 h-20"/>
                  <Link to ='/Grocery' className="mt-2">Grocery</Link>
                </div>
                
        </div>
        <button type="submit" className="bg-blue-500 text-white p-5 m-5 rounded-lg">Login</button>
        </div>
    
    </ul>
    </header>
    </>
  )
}

export default LoginHeader;