"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useFormState } from "react-dom";
import { Bot, Loader2 } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Chamado } from "@/lib/types";
import { categorias } from "@/lib/mock-data";
import { getTriageSuggestion } from "../actions";

const formSchema = z.object({
  titulo: z.string().min(5, "O título deve ter pelo menos 5 caracteres."),
  descricao: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres."),
  categoriaId: z.string({ required_error: "Selecione uma categoria." }),
  prioridade: z.enum(["BAIXA", "MEDIA", "ALTA"], { required_error: "Selecione uma prioridade." }),
});

type TicketFormProps = {
  ticket?: Chamado;
};

function SubmitButton() {
    const { formState } = useForm();
    return (
      <Button type="submit" disabled={formState.isSubmitting}>
        {formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {formState.isSubmitting ? 'Salvando...' : 'Salvar Chamado'}
      </Button>
    )
}

function AISuggestionButton({form}: {form: ReturnType<typeof useForm<z.infer<typeof formSchema>>>}) {
    const { formState } = useForm();
    const [state, formAction] = useFormState(getTriageSuggestion, null);
    
    const handleSuggestion = () => {
        const formData = new FormData();
        formData.append('description', form.getValues('descricao'));
        formAction(formData);
    }
    
    return (
        <>
            <Button type="button" variant="outline" size="sm" onClick={handleSuggestion} disabled={formState.isSubmitting}>
                <Bot className="mr-2 h-4 w-4" />
                Analisar com IA
            </Button>
            {state?.suggestion && (
                <Alert className="mt-4">
                    <Bot className="h-4 w-4" />
                    <AlertTitle>Sugestão da IA</AlertTitle>
                    <AlertDescription>
                        <p className="font-semibold">Categoria: {state.suggestion.suggestedCategory}</p>
                        <p className="font-semibold">Técnico: {state.suggestion.suggestedTechnician}</p>
                        <p className="text-sm text-muted-foreground mt-1">{state.suggestion.justification}</p>
                    </AlertDescription>
                </Alert>
            )}
            {state?.error && (
                <Alert variant="destructive" className="mt-4">
                    <AlertTitle>Erro na Análise</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                </Alert>
            )}
        </>
    )
}

export function TicketForm({ ticket }: TicketFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: ticket?.titulo || "",
      descricao: ticket?.descricao || "",
      categoriaId: ticket?.categoriaId || undefined,
      prioridade: ticket?.prioridade || undefined,
    },
  });


  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would call a server action to save the data to Firestore
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="titulo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Computador não liga" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="descricao"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Detalhe o problema que você está enfrentando."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center">
            <AISuggestionButton form={form} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="categoriaId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categorias.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.nome}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="prioridade"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prioridade</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a prioridade" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="BAIXA">Baixa</SelectItem>
                    <SelectItem value="MEDIA">Média</SelectItem>
                    <SelectItem value="ALTA">Alta</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <SubmitButton />
      </form>
    </Form>
  );
}
