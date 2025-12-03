// src/pages/EventDetails.tsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { useEvent } from "../hooks/useEvent";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { useRsvpMutation } from "../hooks/useRsvpMutation";

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: event, isLoading, isError } = useEvent(id!);
  const user = useSelector((state: RootState) => state.auth.user);
  const rsvpMutation = useRsvpMutation();
  const [message, setMessage] = useState("");

  if (isLoading) return <Loader />;
  if (isError || !event) return <div>Event not found</div>;

  const handleRsvp = (status: "yes" | "no" | "waitlist") => {
    if (!user) {
      setMessage("Please sign in first");
      return;
    }
    rsvpMutation.mutate({ eventId: event.id, userId: user.id, status });
    setMessage(`RSVP '${status}' sent!`);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <p className="text-gray-600 mb-2">{event.description}</p>
      <p className="text-gray-500 mb-2">
        Date: {new Date(event.datetime).toLocaleString()}
      </p>
      <p className="text-gray-500 mb-4">Location: {event.location}</p>
      <div className="space-x-2">
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => handleRsvp("yes")}
        >
          Yes
        </button>
        <button
          className="bg-red-600 text-white px-4 py-2 rounded"
          onClick={() => handleRsvp("no")}
        >
          No
        </button>
        <button
          className="bg-yellow-600 text-white px-4 py-2 rounded"
          onClick={() => handleRsvp("waitlist")}
        >
          Waitlist
        </button>
      </div>
      {message && <p className="mt-4 text-blue-600">{message}</p>}
    </div>
  );
};

export default EventDetails;
