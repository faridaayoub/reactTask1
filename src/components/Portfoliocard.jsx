import React from 'react'
import { Link } from "react-router";

export default function Portfoliocard({imgSrc, openZoom}) {
  return (
    <div className="col-md-4 col-sm-10 portimg mb-4">
              <div className="position-relative" onClick={() => { openZoom(imgSrc); }}>
                <div className="imgoverlay rounded-4 d-flex justify-content-center align-items-center h-100">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height={80}
                        width={80}
                        viewBox="0 0 448 512"
                    >
                    <path
                        fill="#ffffff"
                        d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                    />
                    </svg>
                </div>
                <img src={imgSrc} alt="portfolio1" className="img-fluid rounded-4"/>
                </div>
            </div>
  )
}
