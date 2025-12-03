import { useQuery } from "@tanstack/react-query";
import { Event } from "../types";
import { axiosClient } from "../api/axiosClient";

export const useEvent = (id: string) => {
  return useQuery<Event, Error>({
    queryKey: ["event", id],
    queryFn: async () => {
      try {
        const { data } = await axiosClient.get(`/events/${id}`);
        return data;
      } catch (err) {
        console.error("Failed to fetch event:", err);
        // fallback mock
        return {
          id,
          title: "Mock Event",
          description: "This is a mock event",
          datetime: new Date().toISOString(),
          location: "Campus Hall",
        };
      }
    },
  });
};
