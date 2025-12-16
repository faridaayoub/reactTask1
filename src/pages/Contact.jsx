import Footer from "../components/Footer";
import Navbar from "../components/Navbar";


export default function Contact() {
  return (
    <>   
    <Navbar/>
    <section className="contactus vh-100 d-flex justify-content-center align-items-center">
     <div className="container">
        <h1 className="text-center">CONTACT SECTION</h1>
        <div className="starlinecontact d-flex justify-content-center align-items-center mb-5">
        <div className="contactline"></div>
            <i className="bi bi-star-fill fs-5 mx-3 starcolor"></i>
        <div className="contactline"></div>
        </div>
       <div className="row flex-column justify-content-center align-items-center">
        <div className="col-md-6 col-12">
       <form className="mt-5">
  <div className="form-floating mb-4 w-100 mx-auto">
    <input
      type="text"
      className="form-control "
      id="floatingInput"
      placeholder="userName"
    />
    <label htmlFor="floatingInput">userName</label>
  </div>
  <div className="form-floating mx-auto w-100 mb-4">
    <input
      type="text"
      className="form-control"
      id="floatingPassword"
      placeholder="userAge"
    />
    <label htmlFor="floatingPassword">userAge</label>
  </div>
  <>
  <div className="form-floating mb-4 mx-auto w-100">
    <input
      type="email"
      className="form-control"
      id="floatingInput"
      placeholder="userEmail"
    />
    <label htmlFor="floatingInput">userEmail</label>
  </div>
  <div className="form-floating mx-auto w-100 mb-4">
    <input
      type="password"
      className="form-control"
      id="floatingPassword"
      placeholder="Password"
    />
    <label htmlFor="userPassword">userPassword</label>
  </div>
</>
<button type="submit" className="btn mt-2 submitbtn">
  send Message
</button>
       </form>
       </div>
       </div>
     </div>
    </section>
    <Footer/>
    </>
  )
}
