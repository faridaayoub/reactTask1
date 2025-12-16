import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className='py-5'>
      <div className="container">
        <div className="row justify-content-center text-center py-5">
            <div className="col-4">
                <h3 className='text-white'>LOCATION</h3>
                <p className='text-white'>2215 John Daniel Drive</p>
                <p className='text-white'>Clark, MO 65243</p>
            </div>
            <div className="col-4">
                <h3 className='text-white'>AROUND THE WEB</h3>
                <div className="row justify-content-center">
                    <div className="mediacircle">
                        <i className="bi bi-facebook text-white"></i>
                    </div>
                    <div className="mediacircle">
                        <i className="bi bi-twitter text-white"></i>
                    </div>
                    <div className="mediacircle">
                        <i className="bi bi-linkedin text-white"></i>
                    </div>
                    <div className="mediacircle">
                        <i className="bi bi-globe text-white"></i>
                    </div>
                </div>
            </div>
            <div className="col-4">
                <h3 className='text-white'>ABOUT FREELANCER</h3>
                <p className='text-white'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
        </div>
        </div>
        </footer>
        <div className="foot">
            <p className='text-center p-4'>Copyright © Your Website 2021</p>
        </div>

    </>
  )
}
