import { PageHeader } from "@/components/page-header";
import { TicketForm } from "../components/ticket-form";
import { chamados } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notFound } from "next/navigation";

export default function EditarChamadoPage({ params }: { params: { id: string } }) {
  const ticket = chamados.find(c => c.id === params.id);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Editar Chamado #${ticket.id}`}
        description="Atualize os detalhes do chamado abaixo."
      />
      <Card>
        <CardHeader>
          <CardTitle>Detalhes do Chamado</CardTitle>
        </CardHeader>
        <CardContent>
          <TicketForm ticket={ticket} />
        </CardContent>
      </Card>
    </div>
  );
}
