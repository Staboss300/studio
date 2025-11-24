import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { categorias, chamados, usuarios } from "@/lib/mock-data";

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ABERTO: "destructive",
  EM_ANDAMENTO: "default",
  RESOLVIDO: "secondary",
  ENCERRADO: "outline",
};

export default function HistoricoPage() {
    const closedTickets = chamados.filter(c => c.status === "RESOLVIDO" || c.status === "ENCERRADO");

    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Histórico de Chamados"
          description="Consulte os chamados que já foram finalizados."
        />
        <Card>
            <CardHeader>
                <CardTitle>Chamados Finalizados</CardTitle>
                <CardDescription>Lista de todos os chamados resolvidos ou encerrados.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead className="hidden md:table-cell">Categoria</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden lg:table-cell">Técnico</TableHead>
                    <TableHead className="hidden sm:table-cell">Data Abertura</TableHead>
                    <TableHead className="hidden sm:table-cell">Data Fechamento</TableHead>
                    <TableHead><span className="sr-only">Ações</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {closedTickets.map((chamado) => {
                        const categoria = categorias.find(c => c.id === chamado.categoriaId);
                        const tecnico = usuarios.find(u => u.id === chamado.tecnicoId);
                        return (
                            <TableRow key={chamado.id}>
                                <TableCell className="font-medium">{chamado.titulo}</TableCell>
                                <TableCell className="hidden md:table-cell">{categoria?.nome || 'N/A'}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[chamado.status]}>{chamado.status.replace("_", " ")}</Badge>
                                </TableCell>
                                <TableCell className="hidden lg:table-cell">{tecnico?.nome || 'Não atribuído'}</TableCell>
                                <TableCell className="hidden sm:table-cell">{chamado.dataAbertura.toLocaleDateString()}</TableCell>
                                <TableCell className="hidden sm:table-cell">{chamado.dataFechamento?.toLocaleDateString() || 'N/A'}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm">Ver Detalhes</Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    );
  }
  