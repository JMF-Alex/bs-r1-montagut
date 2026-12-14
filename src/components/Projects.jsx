import ProjectCard from './ProjectCard.jsx'

const projects = [
  {
    id: 1,
    title: 'Weather Dashboard',
    description:
      'A responsive dashboard that shows the current weather and a five day forecast for any city.',
    image: 'https://picsum.photos/id/1015/600/400',
    tags: ['React', 'API'],
    url: '#',
  },
  {
    id: 2,
    title: 'Online Bookstore',
    description:
      'A product catalog with filters and a shopping cart built with a mobile first approach.',
    image: 'https://picsum.photos/id/24/600/400',
    tags: ['Bootstrap', 'JavaScript'],
    url: '#',
  },
  {
    id: 3,
    title: 'Task Manager',
    description:
      'A simple kanban board to organize daily tasks with drag and drop support.',
    image: 'https://picsum.photos/id/180/600/400',
    tags: ['React', 'Git'],
    url: '#',
  },
]

function Projects() {
  return (
    <section id="projects" className="py-5 bg-body-tertiary">
      <div className="container py-4">
        <h2 className="fw-bold text-center mb-5">Projects</h2>
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-12 col-md-6 col-lg-4" key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
