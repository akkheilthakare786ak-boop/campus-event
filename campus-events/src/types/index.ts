export interface Event {
  id: string;
  title: string;
  description: string;
  datetime: string;
  location: string;
}

export interface RSVP {
  id: string;
  eventId: string;
  userId: string;
  status: "yes" | "no" | "waitlist";
}
