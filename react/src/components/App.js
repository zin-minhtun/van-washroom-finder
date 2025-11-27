import { useState, useEffect } from 'react';
import Map from './Map.js';
import WashroomCard from './WashroomCard.js';

const App = () => {
    const [washrooms, setWashrooms] = useState([]);
    const [areas, setAreas] = useState([]);

    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        wheelchair: false,
        area: 'all',
        search: ''
    });

    // load areas for filter dropdown
    useEffect(() => {
        fetch('/areas')
            .then(res => res.json())
            .then(data => {
                const areas = Array.isArray(data) ? data : (data.success ? data.data : data);
                setAreas(areas);
            })
            .catch(err => console.error('Error loading areas:', err));
    }, []);

    // load washrooms when filters change
    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.wheelchair) params.append('wheelchair', 'true');
        if (filters.area !== 'all') params.append('area', filters.area);
        if (filters.search) params.append('search', filters.search);

        // console.log(params);

        fetch(`/washrooms?${params.toString()}`)
            .then(res => res.json())
            .then(data => {
                const washrooms = data.success ? data.data : data;
                setWashrooms(washrooms);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error loading washrooms:', err);
                setLoading(false);
            });
    }, [filters]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="app">
            <header>
                <h1>Vancouver Restroom Finder</h1>
                <p>Find public washrooms in Vancouver</p>
            </header>

            <div className="filters">
                <div className="filter-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={filters.wheelchair}
                            onChange={(e) => handleFilterChange('wheelchair', e.target.checked)}
                        />
                        Wheelchair Accessible
                    </label>
                </div>

                <div className="filter-group">
                    <label>
                        Area: {" "}
                        <select
                            value={filters.area}
                            onChange={(e) => handleFilterChange('area', e.target.value)}
                        >
                            <option value="all">All Areas</option>
                            {areas.map(area => (
                                <option key={area} value={area}>{area}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="filter-group">
                    <label>
                        Search: {" "}
                        <input
                            type="text"
                            placeholder="Park name, location..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </label>
                </div>
            </div>

            <div className="results">
                {loading ? (
                    <p className="loading">Loading washrooms...</p>
                ) : (
                    <>
                        <p className="count">{washrooms.length} washroom{washrooms.length !== 1 ? 's' : ''} found</p>
                        
                        {/* Map Section */}
                        {washrooms.length > 0 && (
                            <div className="map-section">
                                <Map washrooms={washrooms} />
                            </div>
                        )}
                        
                        {/* List Section */}
                        <div className="washroom-list">
                            {washrooms.length === 0 ? (
                                <p className="no-results">No washrooms found. Try adjusting your filters.</p>
                            ) : (
                                washrooms.map(washroom => (
                                    <WashroomCard key={washroom.id} washroom={washroom} />
                                ))
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default App;
