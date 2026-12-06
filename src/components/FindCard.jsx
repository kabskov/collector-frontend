import { Link } from "react-router";

function FindCard({ find }) {
    return (
        <Link to={String(find.findId)}>
            <p>{find.date}</p>
            <p>{find.findSpotName}</p>
            <p>Her skal der vises nogle kategorier</p>
        </Link>
    );
}

export default FindCard;