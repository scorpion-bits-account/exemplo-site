import { PalcoJornada } from "@/components/cinema/palco-jornada";
import { CenaServicos } from "@/components/cinema/cena-servicos";
import { CenaCompromisso } from "@/components/cinema/cena-compromisso";
import { CenaDestino } from "@/components/cinema/cena-destino";

export default function Inicio() {
  return (
    <div className="sob-topo">
      <PalcoJornada />
      <CenaServicos />
      <CenaCompromisso />
      <CenaDestino />
    </div>
  );
}
