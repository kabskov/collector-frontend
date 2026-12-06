import { Link, useParams } from "react-router";
import { fetchData } from "../util/api";
import { useEffect, useState } from "react";

function FindDetails() {

    const { userId, findId } = useParams();
    const [find, setFind] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadFind() {
            try {
                const data = await fetchData(`/users/${userId}/finds/${findId}`);
                setFind(data);
            } catch(err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadFind();
    }, [userId, findId]);

    if (loading) return <p>Henter fund...</p>;
    if (error) return <p>{error}</p>;

    return (
        <>
        <dl>
            <dt>Dato</dt>
            <dd>{find.date}</dd>
            <dt>Fundsted</dt>
            <dd>{find.findSpotName}</dd>
            <dt>Note</dt>
            <dd>{find.note}</dd>
            <dt>Kategorier</dt>
        
            <dt>Billede</dt>
            
        </dl>

        <Link to={`/users/${userId}/finds`}>Tilbage til mine fund</Link>
        </>
    );
}

export default FindDetails;