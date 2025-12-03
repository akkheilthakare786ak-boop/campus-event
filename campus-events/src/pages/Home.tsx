// src/pages/Home.tsx
import React from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { useEvents } from "../hooks/useEvents";
import { Event } from "../types";

const Home: React.FC = () => {
  const { data: events, isLoading, isError } = useEvents();

  if (isLoading) return <Loader />;
  if (isError) return <div>Error loading events</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Upcoming Events</h1>
      <ul className="space-y-4">
        {events?.map((event: Event) => (
          <li
            key={event.id}
            className="p-4 border rounded hover:shadow cursor-pointer"
          >
            <Link to={`/events/${event.id}`}>
              <h2 className="text-xl font-semibold">{event.title}</h2>
              <p>{new Date(event.datetime).toLocaleString()}</p>
              <p>Seats left: {event.seatsRemaining}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
