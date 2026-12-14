const socials = [
  { name: 'GitHub', icon: 'bi-github', url: 'https://github.com' },
  { name: 'LinkedIn', icon: 'bi-linkedin', url: 'https://www.linkedin.com' },
  { name: 'Twitter', icon: 'bi-twitter-x', url: 'https://twitter.com' },
]

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-12 col-md-6 mb-3 mb-md-0">
            <small>&copy; {year} Ada Lovelace. All rights reserved.</small>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="text-white-50 text-decoration-none ms-md-3 mx-2 mx-md-0"
              >
                <i className={`bi ${social.icon} me-1`}></i>
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
