export type RSVPStatus = "Приду" | "Не смогу присутствовать" | "Напомнить ближе к дате";

export type RSVPSubmitAction = "created" | "updated";

export type Guest = {
  guestId: string;
  fullName: string;
  phone: string;
  personalLink?: string;
  status?: RSVPStatus | string;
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

export type RSVPFormData = {
  fullName: string;
  phone: string;
  status: RSVPStatus;
  responseDate: string;
  guestId: string;
  sourceUrl: string;
};

export type RSVPSubmission = RSVPFormData;
