import React from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { axiosClient } from "../api/axiosClient";
import Loader from "../components/Loader";
import { RootState } from "../app/store";
import { RSVP, Event } from "../types";

const MyResponses: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  // Step 1: Fetch RSVPs for this user
  const { data: rsvps, isLoading, isError } = useQuery<RSVP[], Error>({
    queryKey: ["rsvps", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const res = await axiosClient.get(`/rsvps?userId=${user.id}`);
      return res.data;
    },
    enabled: !!user,
  });

  // Step 2: Fetch all events
  const { data: events } = useQuery<Event[], Error>({
    queryKey: ["events"],
    queryFn: async () => {
      const res = await axiosClient.get("/events");
      return res.data;
    },
    enabled: !!rsvps, // only fetch events if RSVPs exist
  });

  if (isLoading || !events) return <Loader />;
  if (isError) return <div>Error loading RSVPs</div>;
  if (!rsvps || rsvps.length === 0)
    return (
      <div className="p-6 text-gray-600">
        You haven’t responded to any events yet. Attend your first event today!
      </div>
    );

  const rsvpWithEvent = rsvps.map((r) => {
    const event = events.find((e) => e.id === r.eventId);
    return { ...r, event };
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Responses</h2>
      <ul className="space-y-4">
        {rsvpWithEvent.map((r) => (
          <li key={r.id} className="p-4 border rounded">
            {r.event ? (
              <>
                <h3 className="text-xl font-semibold">{r.event.title}</h3>
                <p>{r.event.description}</p>
                <p>Date: {new Date(r.event.datetime).toLocaleString()}</p>
                <p>Location: {r.event.location}</p>
                <p className="font-bold">Your response: {r.status}</p>
              </>
            ) : (
              <p>Event not found</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyResponses;
