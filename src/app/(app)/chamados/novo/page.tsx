import { PageHeader } from "@/components/page-header";
import { TicketForm } from "../components/ticket-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NovoChamadoPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Criar Novo Chamado"
        description="Preencha os detalhes abaixo para abrir um novo chamado."
      />
      <Card>
        <CardHeader>
          <CardTitle>Detalhes do Chamado</CardTitle>
        </CardHeader>
        <CardContent>
          <TicketForm />
        </CardContent>
      </Card>
    </div>
  );
}
