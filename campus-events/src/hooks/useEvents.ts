import { useQuery } from "@tanstack/react-query";
import { Event } from "../types";
import { axiosClient } from "../api/axiosClient";

export const useEvents = () => {
  return useQuery<Event[], Error>({
    queryKey: ["events"],
    queryFn: async () => {
      try {
        const { data } = await axiosClient.get("/events");
        return data;
      } catch (err) {
        console.error("Failed to fetch events:", err);
        // fallback mock data
        return [
          {
            id: "1",
            title: "Orientation Day",
            description: "Welcome new students",
            datetime: new Date().toISOString(),
            location: "Main Hall",
          },
          {
            id: "2",
            title: "Tech Talk",
            description: "AI & ML session",
            datetime: new Date().toISOString(),
            location: "Room 101",
          },
        ];
      }
    },
  });
};
