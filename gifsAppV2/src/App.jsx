import React from "react"; 
import { Header } from "./components/header";
import { events } from "./data/events";
import { Event } from "./components/Event";


export const App = () => {
  const dataevents = events;

  return (
  <>
    {dataEvents.map ((event) => {
      return (
      <Event 
        key={event.id_evento}
        event={event.evento}
        startDate={event.fecha_inicio}
        endDate={event.fecha_final}
      />
    )})},
  </>
  );
};
