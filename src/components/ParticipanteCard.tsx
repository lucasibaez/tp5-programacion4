import { Participante } from "../models/Participante";
import { useParticipantes } from "../context/ParticipantesContext";

type Props = {
  participante: Participante;
};

const colorNivel = (nivel: string) => {
  switch (nivel) {
    case "Principiante":
      return "bg-green-200 text-green-800";

    case "Intermedio":
      return "bg-yellow-200 text-yellow-800";

    case "Avanzado":
      return "bg-red-200 text-red-800";

    default:
      return "bg-gray-200 text-gray-800";
  }
};

export default function ParticipanteCard({
  participante,
}: Props) {
  const { eliminar, dispatch } = useParticipantes();

  return (
    <div className="border p-4 rounded">

      <h3 className="font-bold text-lg">
        {participante.nombre}
      </h3>

      <p>Email: {participante.email}</p>
      <p>País: {participante.pais}</p>
      <p>Modalidad: {participante.modalidad}</p>
      <p>Edad: {participante.edad}</p>

      <p className="text-sm mt-2">
        Tecnologías: {participante.tecnologias.join(", ")}
      </p>

      <div className="mt-2">
        <span
          className={`px-2 py-1 rounded ${colorNivel(
            participante.nivel
          )}`}
        >
          {participante.nivel}
        </span>
      </div>

      <p className="mt-2">
        Acepta términos:{" "}
        {participante.aceptaTerminos ? "Sí" : "No"}
      </p>

      <div className="flex gap-2 mt-4">
       <button
  onClick={() => {
    console.log("CLICK EDITAR");
    console.log(participante);

    dispatch({
      type: "SET_EDITANDO",
      payload: participante,
    });
  }}
  className="bg-yellow-500 text-white px-2 py-1"
>
  Editar
</button>

        <button
          onClick={() => eliminar(participante.id)}
          className="bg-red-500 text-white px-2 py-1"
        >
          Eliminar
        </button>
      </div>

    </div>
  );
}