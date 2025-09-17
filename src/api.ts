import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7290/api/v1/controler",
});

export interface SolveRequest {
  n: number;
  m: number;
  p: number;
  grid: number[][];
}

export interface SolveResponse {
  id: number;
  result: number;
}

export const solveTreasure = async (payload: SolveRequest): Promise<SolveResponse> => {
  const res = await API.post<SolveResponse>("", payload);
  return res.data;
};