import React from 'react'
//import slick slider and css files
//npm install react-slick slick-carousel
//slick slider ka use slider bnane k liye kiya jata hai
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import img1 from './Assests/Electronics.jpg'
import img2 from './Assests/Fashion.jpg'
import img3 from './Assests/Food.jpg'


function SliderCart()
{
const Settings ={
    dots:true,
    
    infinite:true,
    speed:500,
    slidesToShow:1,
    slidesToScroll:1,
    autoplay:true,
    autoplaySpeed:2000,
    //responsive breakpoints for 
    //different screen sizes(mobile,tablet,desktop)
      breakpoint:[
      {
        breakpoints:1024,
        settings:{
            slidesToShow:3,
            slidesToScroll:3,
            infinite:true,
        
        }
      },

      {
        breakpoints:600,
        settings:{
            slidesToShow:2,
            slidesToScroll:2,
          initialSlide:2
        }
      },

     ]
}

    return(

<div>
<div  className='container mt-5'>

<Slider {...Settings}>

    {/*first image*/}
 <div>
  <img src={img1} alt='slider1'
   className='img-fluid rounded'/>
 </div>

  {/*second image*/}
   <div>
  <img src={img2} alt='slider2'
   className='img-fluid rounded'/>
 </div>
 
 {/*third image*/}
 <div>
  <img src={img3} alt='slider3'
   className='img-fluid rounded'/>
 </div>
</Slider>
 
</div>


</div>





    )
}
export default SliderCart