"use client";

import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartCardProps } from "./chart-types";
import { ChartShell, formatAxis, formatTooltip, tooltipStyle } from "./chart-utils";

export function AreaChartCard<T extends object>({ title, description, data, xKey, series, valueFormat = "number", height = 300, isLoading }: ChartCardProps<T>) {
  return (
    <ChartShell title={title} description={description} height={height} isLoading={isLoading} isEmpty={data.length === 0}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            {series.map((s) => (
              <linearGradient key={s.key} id={`fill-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={s.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} tickLine={false} axisLine={false} fontSize={12} stroke="var(--muted-foreground)" />
          <YAxis tickLine={false} axisLine={false} fontSize={12} width={56} stroke="var(--muted-foreground)" tickFormatter={(v: number) => formatAxis(v, valueFormat)} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => formatTooltip(Number(v), valueFormat)} />
          {series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />}
          {series.map((s) => (
            <Area key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2} fill={`url(#fill-${s.key})`} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}
