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

export type ContactMode = "contact" | "gh2-edge";

export type ContactAction = (
  previous: ContactState,
  form: FormData,
) => Promise<ContactState>;

export const initialContactState: ContactState = {
  status: "idle",
  attempt: 0,
};
