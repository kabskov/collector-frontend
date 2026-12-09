import { Link } from "react-router";

function FindCard({ find, categories }) {
    return (
        <Link to={String(find.findId)}>
            <img src={find.photoURL} alt="Billede af et stenfund" width={100} />
            <p>{find.date}</p>
            <p>{find.findSpotName}</p>
            <p>{find.categoryIds
                .map((categoryId) => categories.find((category) => category.id === categoryId)?.name)
                .join(", ")}</p>
        </Link>
    );
}

export default FindCard;