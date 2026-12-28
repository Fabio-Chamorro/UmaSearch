import { useState } from 'react';
import { Link } from 'react-router-dom';
import './umas.css';

export function Search() {
    const [umas, setUmas] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    async function toggleList() {
        if (isVisible) {
            setIsVisible(false);
            return;
        }

        if (umas !== null) {
            setIsVisible(true);
            return;
        }

        setIsLoading(true);
        setError('');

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
            setIsVisible(true);
        } catch (fetchError) {
            setError(fetchError.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className="umas-list-page">
            <button
                className="umas-list-toggle"
                type="button"
                onClick={toggleList}
                disabled={isLoading}
                aria-expanded={isVisible}
            >
                {isLoading ? 'Loading Umas...' : isVisible ? 'Hide Umas' : 'Show all Umas'}
            </button>

            {error && <p className="umas-list-error" role="alert">{error}</p>}

            {isVisible && (
                <ul className="umas-list">
                    {umas.length === 0 ? (
                        <li>No Umas found.</li>
                    ) : (
                        umas.map((uma) => (
                            <li key={uma.id}>
                                <Link to={`/uma/${uma.id}`}>{uma.name}</Link>
                            </li>
                        ))
                    )}
                </ul>
            )}
        </section>
    );
}
