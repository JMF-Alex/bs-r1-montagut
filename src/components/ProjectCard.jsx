function ProjectCard({ project }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={project.image} className="card-img-top" alt={project.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{project.title}</h5>
        <p className="card-text text-secondary">{project.description}</p>
        <div className="mb-3">
          {project.tags.map((tag) => (
            <span className="badge bg-primary me-1" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <a href={project.url} className="btn btn-outline-primary mt-auto">
          View project
        </a>
      </div>
    </div>
  )
}

export default ProjectCard
