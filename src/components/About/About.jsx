import "./About.css";
import about from "../../assets/about.png";
import smilingface from "../../assets/smileface.png";

function About() {
  return (
    <section className="about_page">
      <div className="about_image">
        <img className="about_image_b" src={about} alt="about" />
        <img src={smilingface} alt="smilingface" className="about_image_s" />
        <p className="image_text">
          <span>Placeholder image.</span>
          <span>Put an image of yourself here.</span>
        </p>
      </div>
      <div className="about_content">
        <h1 className="about_title">About the author</h1>
        <p className="about_block">
          This block describes the project author. Here you should indicate your
          name, what you do, and which development technologies yo know.
        </p>
        <p className="about_sub-block">
          You can also talk about your experience with TripleTen, which you
          learned there, and how you can help potential customers
        </p>
      </div>
    </section>
  );
}

export default About;
