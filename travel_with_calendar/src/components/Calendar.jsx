import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

const Calendar = ({ travels }) => {
  return (
    <div>
      <h2 style={{ paddingTop: "2rem" }}>Utazások Naptár</h2>
      <FullCalendar
        plugins={[ dayGridPlugin ]}
        initialView="dayGridMonth"
        height={"auto"}
        events={travels.map((travel) => ({
          title: travel.destination,
          start: travel.startDate,
          end: travel.endDate,
        }))}
        firstDay={1}
        locale={"hu"}
        buttonText={{ today: "Ma", month: "Hónap", week: "Hét", day: "Nap" }}
        buttonHints={{ today: "Ma", month: "Hónap", week: "Hét", day: "Nap", next: "Következő", prev: "Előző" }}

      />
    </div>
  );
};

export default Calendar;