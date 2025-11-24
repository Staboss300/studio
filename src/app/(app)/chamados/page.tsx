import Link from "next/link";
import { PlusCircle, ListFilter } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import { chamados, categorias, usuarios } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const priorityVariant: Record<string, "default" | "secondary" | "destructive"> = {
  BAIXA: "secondary",
  MEDIA: "default",
  ALTA: "destructive",
};

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ABERTO: "destructive",
  EM_ANDAMENTO: "default",
  RESOLVIDO: "secondary",
  ENCERRADO: "outline",
};

export default function ChamadosPage() {
  const activeTickets = chamados.filter(c => c.status === "ABERTO" || c.status === "EM_ANDAMENTO");
  
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Chamados"
        description="Gerencie e acompanhe todos os chamados abertos."
      >
        <div className="flex items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1">
                    <ListFilter className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Filtros</span>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filtrar por</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Status</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Categoria</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Técnico</DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/chamados/novo" passHref>
                <Button size="sm" className="gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Novo Chamado</span>
                </Button>
            </Link>
        </div>
      </PageHeader>
      
      <Card>
        <CardHeader>
            <CardTitle>Chamados Ativos</CardTitle>
            <CardDescription>Lista de chamados que precisam de atenção.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Título</TableHead>
                <TableHead className="hidden md:table-cell">Categoria</TableHead>
                <TableHead className="hidden md:table-cell">Prioridade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Técnico</TableHead>
                <TableHead className="hidden sm:table-cell">Data Abertura</TableHead>
                <TableHead><span className="sr-only">Ações</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {activeTickets.map((chamado) => {
                    const categoria = categorias.find(c => c.id === chamado.categoriaId);
                    const tecnico = usuarios.find(u => u.id === chamado.tecnicoId);
                    return (
                        <TableRow key={chamado.id}>
                            <TableCell className="font-medium">{chamado.titulo}</TableCell>
                            <TableCell className="hidden md:table-cell">{categoria?.nome || 'N/A'}</TableCell>
                            <TableCell className="hidden md:table-cell">
                                <Badge variant={priorityVariant[chamado.prioridade]}>{chamado.prioridade}</Badge>
                            </TableCell>
                            <TableCell>
                                <Badge variant={statusVariant[chamado.status]}>{chamado.status.replace("_", " ")}</Badge>
                            </TableCell>
                            <TableCell className="hidden lg:table-cell">{tecnico?.nome || 'Não atribuído'}</TableCell>
                            <TableCell className="hidden sm:table-cell">{chamado.dataAbertura.toLocaleDateString()}</TableCell>
                            <TableCell>
                                <Link href={`/chamados/${chamado.id}`}>
                                    <Button variant="outline" size="sm">Ver</Button>
                                </Link>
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
