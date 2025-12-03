export interface Event {
  id: string;
  title: string;
  description: string;
  datetime: string;
  location: string;
  seatsRemaining: number; // added this
}

export interface RsvpInput {
  eventId: string;
  userId: string;
  status: "yes" | "no" | "waitlist";
}
export interface RSVP {
  id: string;
  eventId: string;
  userId: string;
  status: "yes" | "no" | "waitlist";
}
