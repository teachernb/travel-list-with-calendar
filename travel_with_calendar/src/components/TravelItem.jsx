import Card from "../wrappers/Card";
import styles from "./TravelItem.module.css";

const TravelItem = ({ travel }) => {
  return (
    <Card>
      <div className={styles.container}>
        <h3 className={styles.destination}>{travel.destination}</h3>

        <p className={styles.dates}>
          {travel.startDate} - {travel.endDate}
        </p>

        <p className={styles.infoRow}>
          <span className={styles.label}>Utazás módja:</span> {travel.wayOfTravel}
        </p>

        {travel.notes && (
          <p className={styles.notes}>
            <span className={styles.label}>Megjegyzések:</span> {travel.notes}
          </p>
        )}
      </div>
    </Card>
  );
};

export default TravelItem;