import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './umas.css';

export function Search() {
    const [umas, setUmas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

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
            {!isLoading && !error && umas.length === 0 && <p>No Umas found.</p>}
            {!isLoading && umas.length > 0 && (
                <div className="umas-table-container">
                    <table className="umas-table">
                        <thead>
                            <tr>
                                <th scope="col">Name</th>
                                <th scope="col">Birth</th>
                                <th scope="col">Height</th>
                                <th scope="col">Dormitory</th>
                                <th scope="col">Speed</th>
                                <th scope="col">Stamina</th>
                                <th scope="col">Power</th>
                                <th scope="col">Guts</th>
                                <th scope="col">Wit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {umas.map((uma) => (
                                <tr key={uma.id}>
                                    <th scope="row">
                                        <Link to={`/uma/${uma.id}`}>{uma.name ?? '-'}</Link>
                                    </th>
                                    <td>{uma.birth ?? '-'}</td>
                                    <td>{uma.height ?? '-'}</td>
                                    <td>{uma.dorm ?? '-'}</td>
                                    <td>{uma.speed ?? '-'}</td>
                                    <td>{uma.stamina ?? '-'}</td>
                                    <td>{uma.power ?? '-'}</td>
                                    <td>{uma.guts ?? '-'}</td>
                                    <td>{uma.wit ?? '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
