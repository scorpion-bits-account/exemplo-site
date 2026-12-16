import { PalcoJornada } from "@/components/cinema/palco-jornada";
import { CenaServicos } from "@/components/cinema/cena-servicos";
import { CenaCompromisso } from "@/components/cinema/cena-compromisso";
import { CenaDestino } from "@/components/cinema/cena-destino";
import { CenaOnde } from "@/components/cinema/cena-onde";
import { SnapCenas } from "@/components/cinema/snap-cenas";

export default function Inicio() {
  return (
    <div className="sob-topo">
      <PalcoJornada />
      <CenaServicos />
      <CenaCompromisso />
      <CenaOnde />
      <CenaDestino />
      <SnapCenas />
    </div>
  );
}
