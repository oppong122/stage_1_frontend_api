import "./Footer.css";
import LinkedIn from "../../assets/LinkedIn.png";
import gitHub from "../../assets/github.png";

function Footer() {
  return (
    <footer className="footer_content">
      <div className="copy_right">
        <p className="copy_right-text">
          &#169; 2026 Supersite, Powered by New API{" "}
        </p>
      </div>
      <div className="footer_home">
        <p className="home_tag">Home</p>
        <p className="triple_ten-tag">TripleTen</p>
        <img src={gitHub} alt="gitHub" className="gitHub_tag" />
        <img src={LinkedIn} alt="linkeIn" className="linkedIn_tag" />
      </div>
    </footer>
  );
}

export default Footer;
