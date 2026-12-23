import React from 'react';
import Toolbar from './Toolbar.jsx';
import ProjectList from './ProjectList.jsx';
import { projectsData, allFilters } from '../data/projects.js';

class Portfolio extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedFilter: 'All',
        };
    }

    handleSelectFilter = (filter) => {
        this.setState({ selectedFilter: filter });
    };

    render() {
        const { selectedFilter } = this.state;
        const filteredProjects = selectedFilter === 'All'
            ? projectsData
            : projectsData.filter((project) => project.category === selectedFilter);

        return (
            <div className="portfolio">
                <Toolbar
                    filters={allFilters}
                    selected={selectedFilter}
                    onSelectFilter={this.handleSelectFilter}
                />
                <ProjectList projects={filteredProjects} />
            </div>
        );
    }
}

export default Portfolio;
