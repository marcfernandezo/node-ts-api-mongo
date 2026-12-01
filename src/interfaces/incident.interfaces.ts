interface IIncident {
  id: number;
  title: string;
  priority: Priority;
  resolved: boolean;
}

type Priority = "low" | "high";
