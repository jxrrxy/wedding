export type GuestStatus = "coming" | "not-coming" | "remind";

export type RSVPSubmitAction = "created" | "updated";

export type Guest = {
  id: string;
  fullName: string;
  phone?: string;
};

export type ProgramItem = {
  time: string;
  title: string;
  description: string;
};

export type EventDetail = {
  label: string;
  value: string;
  helper: string;
};

export type StoryPhoto = {
  title: string;
  caption: string;
  image: string;
};

export type RSVPSubmission = {
  fullName: string;
  phone: string;
  status: GuestStatus;
  responseDate: string;
  guestId: string;
  sourceUrl: string;
};
