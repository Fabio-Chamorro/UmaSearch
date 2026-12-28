import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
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
    const [searchParams] = useSearchParams();
    const [umas, setUmas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState(() => ({
        ...emptyFilters,
        name: searchParams.get('name') ?? '',
    }));
    const [areFiltersVisible, setAreFiltersVisible] = useState(true);
    const [sort, setSort] = useState(null);

    const filteredUmas = useMemo(
        () => umas.filter((uma) =>
            columns.every(({ key }) => {
                const filter = filters[key].trim().toLowerCase();
                return !filter || String(uma[key] ?? '').toLowerCase().includes(filter);
            })
        ),
        [umas, filters]
    );

    const sortedUmas = useMemo(() => {
        const sortKey = sort ? sort.key : 'id';
        const direction = sort?.direction === 'desc' ? -1 : 1;

        return [...filteredUmas].sort((umaA, umaB) => {
            const valueA = umaA[sortKey];
            const valueB = umaB[sortKey];

            if (valueA == null || valueB == null) {
                return valueA == null ? (valueB == null ? 0 : 1) : -1;
            }

            const comparison = typeof valueA === 'number' && typeof valueB === 'number'
                ? valueA - valueB
                : String(valueA).localeCompare(String(valueB), undefined, {
                    numeric: true,
                    sensitivity: 'base',
                });

            if (comparison !== 0) {
                return comparison * direction;
            }

            if (sortKey !== 'id') {
                return String(umaA.id).localeCompare(String(umaB.id), undefined, {
                    numeric: true,
                });
            }

            return 0;
        });
    }, [filteredUmas, sort]);

    useEffect(() => {
        const name = searchParams.get('name');
        setFilters((currentFilters) => ({
            ...currentFilters,
            name: name ?? '',
        }));
    }, [searchParams]);

    function updateFilter(key, value) {
        setFilters((currentFilters) => ({ ...currentFilters, [key]: value }));
    }

    function toggleSort(key) {
        setSort((currentSort) => {
            if (currentSort?.key !== key) {
                return { key, direction: 'asc' };
            }

            if (currentSort.direction === 'asc') {
                return { key, direction: 'desc' };
            }

            return null;
        });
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
                                            <th
                                                key={key}
                                                scope="col"
                                                aria-sort={
                                                    sort?.key === key
                                                        ? sort.direction === 'asc' ? 'ascending' : 'descending'
                                                        : undefined
                                                }
                                            >
                                                <button
                                                    type="button"
                                                    className="umas-sort-button"
                                                    onClick={() => toggleSort(key)}
                                                >
                                                    {label}
                                                    <span aria-hidden="true">
                                                        {sort?.key === key
                                                            ? sort.direction === 'asc' ? ' ↑' : ' ↓'
                                                            : ''}
                                                    </span>
                                                </button>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedUmas.map((uma) => (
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
