function Contact() {
  return (
    <section id="contact" className="py-5">
      <div className="container py-4">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-md-8 col-lg-6">
            <h2 className="fw-bold mb-3">Contact</h2>
            <p className="text-secondary mb-4">
              Have a project in mind or just want to say hi? Send me a message
              and I will get back to you as soon as possible.
            </p>
            <a
              href="mailto:ada@example.com"
              className="btn btn-primary btn-lg"
            >
              <i className="bi bi-envelope-fill me-2"></i>
              ada@example.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
