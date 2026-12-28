import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function Uma() {
    let { id } = useParams();
    const [name, setName] = useState('Generic Uma Name');

    useEffect(() => {
        // Fetch data based on the id parameter
        try {
        fetch(`/api/uma?id=${id}`).then(r => r.json()).then(data => {
            // Handle the fetched data
            setName(data.name);
            console.log('Fetched data for UMA:', data.id ,data.name);
        });
        } catch (error) {
            console.error('Error fetching UMA data:', error);
        }
    }, [id]);

    return (
        <div>
            <h1>Uma Página {id} </h1>
            <p>This is the Uma page.</p>
            <p>This will contain information about Uma {id}.</p>
            <p>Name: {name}</p>
        </div>
    );
}