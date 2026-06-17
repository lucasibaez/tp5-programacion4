import { useState } from "react";
import Formularios from "./components/Formularios";
import ParticipanteCard from "./components/ParticipanteCard";
import Filtros from "./components/Filtros";
import { useParticipantes } from "./context/ParticipantesContext";

function Home() {
  const { participantes, resetear } = useParticipantes();
  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroModalidad, setFiltroModalidad] = useState("");
  const [filtroNivel, setFiltroNivel] = useState("");

  const limpiarFiltros = () => {
    setFiltroNombre("");
    setFiltroModalidad("");
    setFiltroNivel("");
  };

  const participantesFiltrados = participantes.filter((p) => {
    return (
      p.nombre.toLowerCase().includes(filtroNombre.toLowerCase()) &&
      (filtroModalidad === "" || p.modalidad === filtroModalidad) &&
      (filtroNivel === "" || p.nivel === filtroNivel)
    );
  });

  return (
    <div className="p-6">
      <h1>Registro de Eventos</h1>

      <button onClick={resetear}>Resetear</button>

      <Formularios />

      <Filtros
        filtroNombre={filtroNombre}
        setFiltroNombre={setFiltroNombre}
        filtroModalidad={filtroModalidad}
        setFiltroModalidad={setFiltroModalidad}
        filtroNivel={filtroNivel}
        setFiltroNivel={setFiltroNivel}
        limpiarFiltros={limpiarFiltros}
      />

      {participantesFiltrados.map((p) => (
        <ParticipanteCard key={p.id} participante={p} />
      ))}
    </div>
  );
}

export default Home;