import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChamadosPorCategoriaChart, ChamadosPorMesChart, ChamadosPorTecnicoChart } from "./components/charts";
import { DateRangePicker } from "./components/date-range-picker";


export default function RelatoriosPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Relatórios"
        description="Visualize os dados de chamados através de gráficos."
      >
        <DateRangePicker />
      </PageHeader>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Chamados por Categoria</CardTitle>
                <CardDescription>Distribuição de chamados nas diferentes categorias.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChamadosPorCategoriaChart />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Chamados por Técnico</CardTitle>
                <CardDescription>Número de chamados atribuídos a cada técnico.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChamadosPorTecnicoChart />
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Chamados por Mês</CardTitle>
                <CardDescription>Volume de chamados abertos ao longo do tempo.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChamadosPorMesChart />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
