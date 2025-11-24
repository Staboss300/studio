"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartDataCategoria = [
  { category: "Hardware", tickets: 186 },
  { category: "Software", tickets: 305 },
  { category: "Rede", tickets: 237 },
  { category: "Impressora", tickets: 73 },
];

const chartDataTecnico = [
    { tecnico: "Bruno Costa", tickets: 120 },
    { tecnico: "Carla Dias", tickets: 190 },
    { tecnico: "Daniel Farias", tickets: 50 },
];

const chartDataMes = [
    { month: "Janeiro", tickets: 86 },
    { month: "Fevereiro", tickets: 92 },
    { month: "Março", tickets: 150 },
    { month: "Abril", tickets: 124 },
    { month: "Maio", tickets: 155 },
    { month: "Junho", tickets: 134 },
];

const chartConfig = {
  tickets: {
    label: "Chamados",
    color: "hsl(var(--primary))",
  },
};

export function ChamadosPorCategoriaChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartDataCategoria}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Bar dataKey="tickets" fill="var(--color-tickets)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}


export function ChamadosPorTecnicoChart() {
    return (
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={chartDataTecnico}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="tecnico"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.split(' ')[0]}
          />
          <YAxis />
          <Tooltip content={<ChartTooltipContent />} />
          <Bar dataKey="tickets" fill="var(--color-tickets)" radius={4} />
        </BarChart>
      </ChartContainer>
    );
  }

export function ChamadosPorMesChart() {
    return (
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <LineChart accessibilityLayer data={chartDataMes}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickFormatter={(value) => value.slice(0, 3)} />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="tickets" stroke="var(--color-tickets)" strokeWidth={2} />
            </LineChart>
      </ChartContainer>
    )
}
