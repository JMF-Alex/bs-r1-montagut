const skills = [
  { name: 'HTML & CSS', level: 90, color: 'bg-danger' },
  { name: 'JavaScript', level: 80, color: 'bg-warning' },
  { name: 'React', level: 75, color: 'bg-info' },
  { name: 'Bootstrap', level: 85, color: 'bg-primary' },
  { name: 'Git', level: 70, color: 'bg-success' },
]

function Skills() {
  return (
    <section id="skills" className="py-5">
      <div className="container py-4">
        <h2 className="fw-bold text-center mb-5">Skills</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            {skills.map((skill) => (
              <div className="mb-4" key={skill.name}>
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-semibold">{skill.name}</span>
                  <span className="text-secondary">{skill.level}%</span>
                </div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className={`progress-bar ${skill.color}`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
