export interface HeatmapData {
  [year: number]: MonthlyReturn[]
}


export interface MonthlyReturn {
  month: number;
  return: number;
}
