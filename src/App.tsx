import { useState } from "react";
import { Container, Typography } from "@mui/material";
import type { SolveResponse } from "./api";
import Home from "./pages/Home";
import Result from "./pages/Result";

export default function App() {
  const [result, setResult] = useState<SolveResponse | null>(null);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Tìm kho báu
      </Typography>
      {!result ? (
        <Home onSolved={setResult} />
      ) : (
        <Result result={result} onBack={() => setResult(null)} />
      )}
    </Container>
  );
}
