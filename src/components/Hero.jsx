function Hero() {
  return (
    <header id="home" className="bg-primary text-white py-5">
      <div className="container py-4">
        <div className="row align-items-center justify-content-center text-center text-md-start">
          <div className="col-12 col-md-4 col-lg-3 mb-4 mb-md-0 text-center">
            <img
              src="https://i.pravatar.cc/300?img=47"
              alt="Portrait of Ada Lovelace"
              className="img-fluid rounded-circle border border-4 border-light shadow"
              width="220"
              height="220"
            />
          </div>
          <div className="col-12 col-md-8 col-lg-7">
            <h1 className="display-4 fw-bold">Ada Lovelace</h1>
            <p className="lead mb-4">
              Front-end developer who turns ideas into clean, responsive
              interfaces.
            </p>
            <a href="#projects" className="btn btn-light btn-lg me-2 mb-2">
              See my work
            </a>
            <a href="#contact" className="btn btn-outline-light btn-lg mb-2">
              Contact me
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero
