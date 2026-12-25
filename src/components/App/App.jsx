import { useState } from 'react';
import Toolbar from '../Toolbar/Toolbar.jsx';
import ProjectList from '../ProjectList/ProjectList.jsx';
import { projectsData, allFilters } from '../../data/projects.js';
import './App.css';

function App() {
    const [selectedFilter, setSelectedFilter] = useState('All');

    const filteredProjects = selectedFilter === 'All'
        ? projectsData
        : projectsData.filter((project) => project.category === selectedFilter);

    return (
        <div className="portfolio">
            <Toolbar
                filters={allFilters}
                selected={selectedFilter}
                onSelectFilter={setSelectedFilter}
            />
            <ProjectList projects={filteredProjects} />
        </div>
    );
}

export default App;
