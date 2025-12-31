import { DataPoint } from "./types";

export const parseData = (input: string): DataPoint[] => {
  try {
    // Try JSON first
    const parsed = JSON.parse(input);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    throw new Error("Input is not a JSON array");
  } catch (e) {
    // Fallback: Extremely simple CSV parser for demo purposes
    // Note: In production, use a library like PapaParse
    const lines = input.trim().split('\n');
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim());
    const data: DataPoint[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length === headers.length) {
        const obj: DataPoint = {};
        headers.forEach((header, index) => {
          const val = values[index].trim();
          // Attempt to convert to number
          const num = Number(val);
          obj[header] = isNaN(num) ? val : num;
        });
        data.push(obj);
      }
    }
    return data;
  }
};

// Helper to truncate data for LLM context window efficiently
export const getBriefDataSummary = (data: DataPoint[]): string => {
  if (data.length === 0) return "No data provided.";
  
  const headers = Object.keys(data[0]);
  const sampleSize = Math.min(data.length, 10);
  const sample = data.slice(0, sampleSize);
  
  return JSON.stringify({
    columns: headers,
    totalRows: data.length,
    sampleRows: sample
  });
};