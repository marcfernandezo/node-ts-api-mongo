import type { IIncident } from "../interfaces/incident.interfaces";

const incidents: IIncident[] = [
  {
    id: 1,
    title: "Proyector sin señal",
    priority: "high",
    resolved: false,
  },
  {
    id: 2,
    title: "Ratón sustituido",
    priority: "low",
    resolved: true
  }
];

let nextId = 3;
