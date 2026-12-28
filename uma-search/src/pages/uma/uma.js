import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './uma.css';

export function Uma() {
    let { id } = useParams();
    const [name, setName] = useState('Generic Uma Name');

    useEffect(() => {
        // Fetch data based on the id parameter
        try {
        fetch(`/api/uma?id=${id}`).then(r => r.json()).then(data => {
            // Handle the fetched data
            setName(data.name);
            console.log('Fetched data for UMA:', data);
        });
        } catch (error) {
            console.error('Error fetching UMA data:', error);
        }
    }, [id]);

    return (
        <div className="uma-page">
            <header className="uma-profile">
                <img
                    className="uma-profile-image"
                    src={`https://umamusume.run/images/characters/card-100${id}01.webp`}
                    alt={name}
                />
                <h1>{name}</h1>
            </header>
            <p>This is the Uma page.</p>
            <p>This will contain information about Uma {id}.</p>
            <p>Name: {name}</p>
        </div>
    );
}