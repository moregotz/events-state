import React from 'react';
import { createRoot } from 'react-dom/client';

const projectsData = [
    { id: 1, src: './img/200.jpg', category: 'Websites' },
    { id: 2, src: './img/cody.jpg', category: 'Flayers' },
    { id: 3, src: './img/Triangle_003.jpg', category: 'Business Cards' },
    { id: 4, src: './img/place200x290.png', category: 'Websites' },
    { id: 5, src: './img/mon.jpg', category: 'Business Cards' },
    { id: 6, src: './img/place200x290_1.png', category: 'Flayers' },
    { id: 7, src: './img/place200x290_2.png', category: 'Websites' },
    { id: 8, src: './img/dia.jpg', category: 'Business Cards' },
    { id: 9, src: './img/place200x290_3.png', category: 'Flayers' },
    { id: 10, src: './img/emi_haze.jpg', category: 'Websites' },
    { id: 11, src: './img/the_ninetys_brand.jpg', category: 'Flayers' },
    { id: 12, src: './img/transmission.jpg', category: 'Business Cards' },
    { id: 13, src: './img/Triangle_350x197.jpg', category: 'Flayers' },
    { id: 14, src: './img/Triangle_350x197_1.jpg', category: 'Websites' },
];

const allFilters = ['All', 'Websites', 'Flayers', 'Business Cards'];

function Toolbar({ filters, selected, onSelectFilter }) {
    return (
        <div className="toolbar">
            {filters.map(filter => (
                <button
                    key={filter}
                    className={selected === filter ? 'active' : ''}
                    onClick={() => onSelectFilter(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

function ProjectList({ projects }) {
    return (
        <div className="project-list">
            {projects.map(project => (
                <div key={project.id} className="project-card">
                    <img src={project.src} alt="project" />
                </div>
            ))}
        </div>
    );
}

class Portfolio extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedFilter: 'All',
        };
    }

    handleSelectFilter = (filter) => {
        this.setState({ selectedFilter: filter });
    }

    render() {
        const { selectedFilter } = this.state;
        const filteredProjects = selectedFilter === 'All'
            ? projectsData
            : projectsData.filter(project => project.category === selectedFilter);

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

const root = createRoot(document.getElementById('root'));
root.render(<Portfolio />);