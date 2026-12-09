import { Link, useParams } from "react-router";

function Dashboard() {

    const { userId } = useParams();

    return (
        <>
        <h1>Min side</h1>

        <Link to={`/users/${userId}/new-find`}>Opret nyt fund</Link>
        <Link to={`/users/${userId}/finds`}>Se mine fund</Link>
        </>
    );
}

export default Dashboard;