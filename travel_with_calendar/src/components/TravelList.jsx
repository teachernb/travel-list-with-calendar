import TravelItem from "./TravelItem";

const TravelList = ({ travels }) => {
  return (
    <div className="travel-list">
      {travels.length === 0 ? (
        <h2>Nincsenek utazások hozzáadva.</h2>
      ) : (
        <h2>Utazások Listája</h2>
      )}
      {travels.map((travel) => (
        <TravelItem key={travel.id} travel={travel} />
       ))}
    </div>
  );
};

export default TravelList;
