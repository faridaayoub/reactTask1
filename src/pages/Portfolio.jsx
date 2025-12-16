import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import port1 from '../assets/images/poert1.png'
import port2 from '../assets/images/port2.png'
import port3 from '../assets/images/port3.png'
import Portfoliocard from "../components/Portfoliocard";
import Portfolioimage from "../pages/Portfolioimage";
import { useState } from "react";


export default function Portfolio() {
  const images = [port1, port2, port3, port1, port2, port3];
  const [selectedImage, setSelectedImage] = useState(null);

   function openZoom(img) {
    setSelectedImage(img);
  }
  function closeZoom() {
    setSelectedImage(null);
  }


  return (
    <>
    <Navbar/>
    <>
     <section className="portfolio d-flex justify-content-center align-items-center py-5">
        <div className="container">
            <h1 className='text-center mt-5 pt-5 text-decoration-none '>PORTFOLIO COMPONENT</h1>
        <div className="starlinecontact d-flex justify-content-center align-items-center mb-5">
        <div className="contactline"></div>
            <i className="bi bi-star-fill fs-5 mx-3 starcolor"></i>
        <div className="contactline"></div>
        </div>
        <div className="row">
        {images.map(function(img,index){
          return <Portfoliocard  
          imgSrc={img}
          key={index}
          openZoom={openZoom}
          />; 
          })}
        </div>
        </div>
     </section>
     {selectedImage && <Portfolioimage imgSrc={selectedImage} close={closeZoom}/>}
    </>
    <Footer/>
    </>
    
  )
}
