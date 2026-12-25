import './ProjectList.css';

const ProjectList = ({ projects }) => (
    <div className="project-list">
        {projects.map((project) => (
            <div key={project.id} className="project-card">
                <img src={project.src} alt={project.category} />
            </div>
        ))}
    </div>
);

export default ProjectList;