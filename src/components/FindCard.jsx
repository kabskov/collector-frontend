// Ét fund i galleriet med billede, dato, kategorier og fundsted. Bruges i FindsList.
// Skal ikke fetche.
// Skal minde om Profile fra react-eksempel
import { Link } from "react-router";


// TODO Find ud af, hvorfor der skal stå String (det er sikkert noget med, at det skal parses til en string, fordi det skal bruges i en URL).
function FindCard() {
    return (
        <Link to={String(find.findId)}>
            <p>20-08-2026</p>
            <p>Birkerød</p>
            <p>En flot sten</p>
            <p>Her skal der vises nogle kategorier</p>
        </Link>
    );
}

export default FindCard;