export type Usuario = {
  id: string;
  nome: string;
  email: string;
  funcao: 'ADMIN' | 'TECNICO';
  ativo: boolean;
};

export type Categoria = {
  id: string;
  nome: string;
};

export type Chamado = {
  id: string;
  titulo: string;
  descricao: string;
  categoriaId: string;
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA';
  status: 'ABERTO' | 'EM_ANDAMENTO' | 'RESOLVIDO' | 'ENCERRADO';
  dataAbertura: Date;
  dataFechamento?: Date;
  tecnicoId?: string;
};
