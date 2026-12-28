export interface ChartSeries {
  key: string;
  label: string;
  color: string;
}

export type ChartValueFormat = "currency" | "number";

export interface ChartCardProps<T extends object> {
  title: string;
  description?: string;
  data: T[];
  xKey: string;
  series: ChartSeries[];
  valueFormat?: ChartValueFormat;
  height?: number;
  isLoading?: boolean;
}
