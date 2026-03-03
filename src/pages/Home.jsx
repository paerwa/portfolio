import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-left">
        <p className="intro">Hi I am</p>
        <h3 className="name">Paerwa Pantawong</h3>

        <h1>
          <span>Frontend</span> Developer
        </h1>

        <p className="desc">
          I am a passionate junior developer who loves building modern web
          applications using React and JavaScript.
        </p>

        <button className="hire-btn">Hire Me</button>
      </div>

      <div className="home-right">
        <div className="image-wrapper">
          <img src="/profile.jpg" alt="profile" />
        </div>

        <div className="socials">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-linkedin"></i>
        </div>
      </div>
    </section>
  );
}

export default Home;