export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  topics: string[];
  message: string;
  consent: boolean;
};

export type ContactState = {
  status: "idle" | "invalid" | "error" | "success";
  attempt: number;
  values?: ContactValues;
  errors?: Partial<Record<keyof ContactValues, string[]>>;
};

export const initialContactState: ContactState = {
  status: "idle",
  attempt: 0,
};
