import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './home.css';

export function Home() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    function submitSearch(event) {
        event.preventDefault();
        const search = query.trim();
        navigate(search ? `/search?name=${encodeURIComponent(search)}` : '/search');
    }

    return (
        <div className="home-page">
            <section className="home-hero">
                <div className="home-hero-copy">
                    <span className="home-eyebrow">Uma database explorer</span>
                    <h1>Find the Uma that fits your roster.</h1>
                    <p>
                        Search names and compare the stats that matter, from raw attributes
                        to dormitory and training details.
                    </p>
                    <form className="home-search" role="search" onSubmit={submitSearch}>
                        <label className="home-search-label" htmlFor="home-search-input">
                            Search by name
                        </label>
                        <div className="home-search-control">
                            <input
                                id="home-search-input"
                                type="search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Try Special Week"
                            />
                            <button type="submit">Search</button>
                        </div>
                    </form>
                    <div className="home-hero-actions">
                        <Link className="home-primary-action" to="/search">Browse all Umas</Link>
                        <Link className="home-text-action" to="/uma/1">View featured profile <span aria-hidden="true">-&gt;</span></Link>
                    </div>
                </div>
                <div className="home-hero-art" aria-hidden="true">
                    <div className="home-art-ring home-art-ring-one" />
                    <div className="home-art-ring home-art-ring-two" />
                    <div className="home-art-card">
                        <span className="home-art-kicker">Scout profile</span>
                        <strong>UMA</strong>
                        <span className="home-art-tag">Speed / Stamina / Power</span>
                    </div>
                </div>
            </section>

            <section className="home-section" aria-labelledby="home-tools-title">
                <div className="home-section-heading">
                    <div>
                        <span className="home-eyebrow home-eyebrow-dark">Built for quick scouting</span>
                        <h2 id="home-tools-title">Everything you need to compare.</h2>
                    </div>
                    <p>Go from discovery to detail without digging through scattered tables.</p>
                </div>
                <div className="home-feature-grid">
                    <article className="home-feature-card home-feature-card-accent">
                        <span className="home-feature-number">01</span>
                        <h3>Search the roster</h3>
                        <p>Filter the full Uma list by name and the attributes that matter to you.</p>
                        <Link to="/search">Open search <span aria-hidden="true">-&gt;</span></Link>
                    </article>
                    <article className="home-feature-card">
                        <span className="home-feature-number">02</span>
                        <h3>Compare attributes</h3>
                        <p>Sort and scan birth, dormitory, speed, stamina, power, guts, and wit.</p>
                        <Link to="/search">View data <span aria-hidden="true">-&gt;</span></Link>
                    </article>
                    <article className="home-feature-card">
                        <span className="home-feature-number">03</span>
                        <h3>Explore profiles</h3>
                        <p>Jump from a search result to a focused profile for the Uma you want to learn more about.</p>
                        <Link to="/uma/1">See a profile <span aria-hidden="true">-&gt;</span></Link>
                    </article>
                </div>
            </section>

            <section className="home-stat-strip" aria-label="UmaSearch features">
                <div><strong>All-in-one</strong><span>Roster database</span></div>
                <div><strong>9</strong><span>Data points per Uma</span></div>
                <div><strong>Fast</strong><span>Filtering and sorting</span></div>
            </section>
        </div>
    );
}
