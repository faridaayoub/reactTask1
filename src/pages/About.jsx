import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Starline from '../components/Starline'

export default function About() {
  return (
    <>
    <Navbar/>
    <section className="about d-flex flex-column justify-content-center align-items-center vh-100">
        <div className="container">
            <h1 className='text-center text-white'>ABOUT COMPONENT</h1>
            <Starline/>
            <div className="row justify-content-center mt-2">
                <div className="col-md-5">
                    <p className='text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                </div>
                <div className="col-md-5">
                    <p className='text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                </div>
            </div>
        </div>
        
    </section>
    <Footer/>
    </>
  )
}
