import React from 'react';

const ProjectList = ({ projects }) => (
    <div className="project-list">
        {projects.map((project) => (
            <div key={project.id} className="project-card">
                <img src={project.src} alt="image" />
            </div>
        ))}
    </div>
);

export default ProjectList;
