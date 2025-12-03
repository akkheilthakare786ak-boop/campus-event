import { useMutation, useQueryClient, QueryKey } from "@tanstack/react-query";
import { axiosClient } from "../api/axiosClient";
import { RsvpInput } from "../types";

export const useRsvpMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, RsvpInput>({
    mutationFn: async (rsvp: RsvpInput) => {
      await axiosClient.post("/rsvps", rsvp);
    },
    onSuccess: () => {
      const invalidate = (key: QueryKey) =>
        queryClient.invalidateQueries({ queryKey: key });
      invalidate(["events"]);
      invalidate(["event"]);
      invalidate(["rsvps"]);
    },
  });
};
