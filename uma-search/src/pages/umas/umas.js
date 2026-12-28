import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './umas.css';

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'birth', label: 'Birth' },
    { key: 'height', label: 'Height' },
    { key: 'dorm', label: 'Dormitory' },
    { key: 'speed', label: 'Speed' },
    { key: 'stamina', label: 'Stamina' },
    { key: 'power', label: 'Power' },
    { key: 'guts', label: 'Guts' },
    { key: 'wit', label: 'Wit' },
];

const emptyFilters = Object.fromEntries(columns.map(({ key }) => [key, '']));

export function Search() {
    const [umas, setUmas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState(emptyFilters);
    const [areFiltersVisible, setAreFiltersVisible] = useState(true);

    const filteredUmas = useMemo(
        () => umas.filter((uma) =>
            columns.every(({ key }) => {
                const filter = filters[key].trim().toLowerCase();
                return !filter || String(uma[key] ?? '').toLowerCase().includes(filter);
            })
        ),
        [umas, filters]
    );

    function updateFilter(key, value) {
        setFilters((currentFilters) => ({ ...currentFilters, [key]: value }));
    }

    useEffect(() => {
        async function loadUmas() {
            try {
                const response = await fetch('/api/umas');
                if (!response.ok) {
                    throw new Error(`Could not load Umas (${response.status}).`);
                }

                const data = await response.json();
                if (!Array.isArray(data)) {
                    throw new Error('The Umas response was not a list.');
                }

                setUmas(data);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setIsLoading(false);
            }
        }

        loadUmas();
    }, []);

    return (
        <section className="umas-list-page">
            <h1>All Umas</h1>
            {isLoading && <p>Loading Umas...</p>}
            {error && <p className="umas-list-error" role="alert">{error}</p>}
            {!isLoading && !error && (
                <>
                    <div className="umas-filter-toolbar">
                        <button
                            type="button"
                            className="umas-filter-toggle"
                            aria-expanded={areFiltersVisible}
                            aria-controls="umas-filters"
                            onClick={() => setAreFiltersVisible((visible) => !visible)}
                        >
                            {areFiltersVisible ? 'Hide filters' : 'Show filters'}
                        </button>
                        <button
                            type="button"
                            className="umas-filter-clear"
                            onClick={() => setFilters({ ...emptyFilters })}
                            disabled={columns.every(({ key }) => filters[key] === '')}
                        >
                            Clear filters
                        </button>
                        {umas.length > 0 && (
                            <span className="umas-result-count">
                                {filteredUmas.length} of {umas.length} Umas
                            </span>
                        )}
                    </div>

                    {areFiltersVisible && (
                        <div className="umas-filters" id="umas-filters">
                            {columns.map(({ key, label }) => (
                                <label key={key} htmlFor={`uma-filter-${key}`}>
                                    {label}
                                    <input
                                        id={`uma-filter-${key}`}
                                        type="search"
                                        value={filters[key]}
                                        onChange={(event) => updateFilter(key, event.target.value)}
                                    />
                                </label>
                            ))}
                        </div>
                    )}

                    {umas.length === 0 ? (
                        <p>No Umas found.</p>
                    ) : filteredUmas.length === 0 ? (
                        <p>No Umas match the current filters.</p>
                    ) : (
                        <div className="umas-table-container">
                            <table className="umas-table">
                                <thead>
                                    <tr>
                                        {columns.map(({ key, label }) => (
                                            <th key={key} scope="col">{label}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUmas.map((uma) => (
                                        <tr key={uma.id}>
                                            {columns.map(({ key }) => (
                                                key === 'name' ? (
                                                    <th key={key} scope="row">
                                                        <Link to={`/uma/${uma.id}`}>{uma.name ?? '-'}</Link>
                                                    </th>
                                                ) : (
                                                    <td key={key}>{uma[key] ?? '-'}</td>
                                                )
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
