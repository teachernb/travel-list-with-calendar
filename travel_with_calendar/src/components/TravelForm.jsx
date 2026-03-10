import { useRef, useState } from "react";
import Card from "../wrappers/Card";
import Swal from "sweetalert2";
import styles from "./TravelForm.module.css";

const TravelForm = ({ sendDataToApp }) => {
  const destinationRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();
  const notesRef = useRef();

  const [wayOfTravelState, setWayOfTravelState] = useState("plane");

  const handleSubmit = (event) => {
    event.preventDefault();
    summarizeTravelData();
  };

  const summarizeTravelData = () => {
    const destination = destinationRef.current.value;
    const startDate = startDateRef.current.value;
    const endDate = endDateRef.current.value;
    const wayOfTravel = wayOfTravelState;
    const notes = notesRef.current.value;

    if (!destination || !startDate || !endDate || !wayOfTravel) {
      Swal.fire({
        icon: "error",
        title: "Hiba",
        text: "Kérem töltse ki a kötelező mezőket!",
      });
      return;
    }

    if(new Date(startDate) > new Date(endDate)) {
      Swal.fire({
        icon: "error",
        title: "Hiba",
        text: "A kezdő dátumnak korábban kell lennie, mint a befejező dátumnak!",
      });
      return;
    }

    sendDataToApp({ destination, startDate, endDate, wayOfTravel, notes });
  };

  return (
    <Card>
      <div className={styles.container}>
        <h2 className={styles.title}>Utazás megtervezése</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="destination">
              Úti cél*
            </label>
            <input
              className={styles.input}
              type="text"
              id="destination"
              ref={destinationRef}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="startDate">
              Kezdő dátum*
            </label>
            <input
              className={styles.input}
              type="date"
              id="startDate"
              ref={startDateRef}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="endDate">
              Befejező dátum*
            </label>
            <input
              className={styles.input}
              type="date"
              id="endDate"
              ref={endDateRef}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="wayOfTravel">
              Utazás módja*
            </label>
            <select
              className={styles.select}
              id="wayOfTravel"
              onChange={(e) => setWayOfTravelState(e.target.value)}
            >
              <option value="Repülő">Repülő</option>
              <option value="Vonat">Vonat</option>
              <option value="Autó">Autó</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="notes">
              Megjegyzések
            </label>
            <textarea
              className={styles.textarea}
              id="notes"
              ref={notesRef}
            ></textarea>
          </div>

          <button className={styles.button} type="submit">
            Küldés
          </button>
        </form>
      </div>
    </Card>
  );
};

export default TravelForm;