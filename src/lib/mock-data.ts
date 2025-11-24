import type { Usuario, Categoria, Chamado } from './types';

export const usuarios: Usuario[] = [
  { id: 'user-1', nome: 'Alice Silva', email: 'alice.silva@example.com', funcao: 'ADMIN', ativo: true },
  { id: 'user-2', nome: 'Bruno Costa', email: 'bruno.costa@example.com', funcao: 'TECNICO', ativo: true },
  { id: 'user-3', nome: 'Carla Dias', email: 'carla.dias@example.com', funcao: 'TECNICO', ativo: true },
  { id: 'user-4', nome: 'Daniel Farias', email: 'daniel.farias@example.com', funcao: 'TECNICO', ativo: false },
];

export const categorias: Categoria[] = [
  { id: 'cat-1', nome: 'Hardware' },
  { id: 'cat-2', nome: 'Software' },
  { id: 'cat-3', nome: 'Rede' },
  { id: 'cat-4', nome: 'Impressora' },
];

export const chamados: Chamado[] = [
  {
    id: 'tkt-1',
    titulo: 'Computador não liga',
    descricao: 'O computador da sala 304 não está ligando. Já tentei trocar o cabo de força e nada.',
    categoriaId: 'cat-1',
    prioridade: 'ALTA',
    status: 'ABERTO',
    dataAbertura: new Date('2024-07-20T09:00:00Z'),
    tecnicoId: 'user-2',
  },
  {
    id: 'tkt-2',
    titulo: 'Impressora sem tinta',
    descricao: 'A impressora do segundo andar está com o cartucho de tinta preta vazio.',
    categoriaId: 'cat-4',
    prioridade: 'MEDIA',
    status: 'EM_ANDAMENTO',
    dataAbertura: new Date('2024-07-19T14:30:00Z'),
    tecnicoId: 'user-3',
  },
  {
    id: 'tkt-3',
    titulo: 'Sistema ERP lento',
    descricao: 'O sistema de ERP está apresentando lentidão extrema desde o início da manhã.',
    categoriaId: 'cat-2',
    prioridade: 'ALTA',
    status: 'ABERTO',
    dataAbertura: new Date('2024-07-20T08:15:00Z'),
  },
  {
    id: 'tkt-4',
    titulo: 'Problema de conexão Wi-Fi',
    descricao: 'Não consigo me conectar à rede Wi-Fi corporativa no meu notebook.',
    categoriaId: 'cat-3',
    prioridade: 'MEDIA',
    status: 'RESOLVIDO',
    dataAbertura: new Date('2024-07-18T11:00:00Z'),
    dataFechamento: new Date('2024-07-18T16:45:00Z'),
    tecnicoId: 'user-2',
  },
  {
    id: 'tkt-5',
    titulo: 'Instalação do Photoshop',
    descricao: 'Preciso que o Adobe Photoshop seja instalado no meu computador para um novo projeto.',
    categoriaId: 'cat-2',
    prioridade: 'BAIXA',
    status: 'ENCERRADO',
    dataAbertura: new Date('2024-07-15T10:00:00Z'),
    dataFechamento: new Date('2024-07-15T12:00:00Z'),
    tecnicoId: 'user-3',
  },
   {
    id: 'tkt-6',
    titulo: 'Mouse quebrado',
    descricao: 'O clique esquerdo do meu mouse parou de funcionar.',
    categoriaId: 'cat-1',
    prioridade: 'MEDIA',
    status: 'RESOLVIDO',
    dataAbertura: new Date('2024-07-17T15:00:00Z'),
    dataFechamento: new Date('2024-07-17T15:30:00Z'),
    tecnicoId: 'user-2',
  },
];
