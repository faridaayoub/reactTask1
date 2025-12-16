

export default function Portfolioimage({imgSrc, close}) {

  return (
    <>
    <div className="portfolio position-relative">
        <div className="portfoliooverlay" onClick={close}></div>
        <img src={imgSrc} alt="portfolio" className="zoomimg"/>
    </div>
    </>
  )
}
