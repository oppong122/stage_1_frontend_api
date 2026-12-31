import "./Preloader.css";

function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader-spin">
        <div className="circle-preloader"></div>
        <p className="preloader-txt">Searching for news...</p>
      </div>
    </div>
  );
}

export default Preloader;
