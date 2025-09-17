import { Button, Typography, Paper } from "@mui/material";
import type { SolveResponse } from "../api";


interface ResultProps {
  result: SolveResponse;
  onBack: () => void;
}

export default function Result({ result, onBack }: ResultProps) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Kết quả
      </Typography>
      <Typography>ID bản ghi: {result.id}</Typography>
      <Typography>
        Nhiên liệu tối thiểu: {result.result.toFixed(6)}
      </Typography>
      <Button sx={{ mt: 2 }} variant="outlined" onClick={onBack}>
        Quay lại
      </Button>
    </Paper>
  );
}