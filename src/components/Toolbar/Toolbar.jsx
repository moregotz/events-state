import './Toolbar.css';

const Toolbar = ({ filters, selected, onSelectFilter }) => (
    <div className="toolbar">
        {filters.map((filter) => (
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

export default Toolbar;