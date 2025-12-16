import Navbar from '../components/Navbar'
import avatar from '../assets/images/avataaars.svg'
import Footer from '../components/Footer'
import Starline from '../components/Starline'

export default function Home() {
  return (
    <>
      <Navbar/>
      <section className="homepage">
      <div className="container">
        <div className="section ">
          <div className="home d-flex flex-column justify-content-center align-items-center vh-100">
              <img src={avatar} alt="avatar" className="avatar"/>
              <h1 className="text-white mt-4 framework">START FRAMEWORK</h1>
              <Starline/>
              <p className='text-white mt-3'>Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
      </div>
      </section>
        <Footer/>
    </>
  )
}