import { Boxes, CarFront, Route, Sofa, Truck, type LucideProps } from "lucide-react";

const mapa: Record<string, React.ComponentType<LucideProps>> = {
  "fretes-e-carretos": Truck,
  "mudancas-sob-medida": Sofa,
  "guincho-24h": CarFront,
  "transporte-interestadual": Route,
  "cargas-especiais": Boxes,
};

export function IconeServico({ slug, ...props }: { slug: string } & LucideProps) {
  const Icone = mapa[slug] ?? Truck;
  return <Icone strokeWidth={1.5} aria-hidden {...props} />;
}
