import TravelItem from "./TravelItem";

const TravelList = ({ travels }) => {
  return (
    <div className="travel-list">
      {travels.map((travel) => (
        <TravelItem key={travel.id} travel={travel} />
       ))}
    </div>
  );
};

export default TravelList;
