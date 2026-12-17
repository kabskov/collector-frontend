import FindCard from "../finds/FindCard";
import styles from "./FindsList.module.css";

function FindsList({ finds }) {

    return (
        <>
        <div className={styles.list}>
            {finds.map((find) => (
                <FindCard key={find.findId} find={find} />
            ))}
        </div>
        </>
    );
}

export default FindsList;