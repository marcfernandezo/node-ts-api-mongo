export interface IIncident {
  id: number;
  title: string;
  priority: Priority;
  resolved: boolean;
}

export type Priority = "low" | "high";
