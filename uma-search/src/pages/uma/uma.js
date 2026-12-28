import { useParams } from 'react-router-dom';

export function Uma() {
    let { id } = useParams();

    async function fetchData() {
        try {
            const response = await fetch(`https://api.example.com/uma/${id}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    let {name, description} = fetchData();

    return (
        <div>
            <h1>Uma Página {id} </h1>
            <p>This is the Uma page.</p>
            <p>This will contain information about Uma {id}.</p>
            <p>Name: {name}</p>
            <p>Description: {description}</p>
        </div>
    );
}