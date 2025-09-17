import { useState } from "react";
import { Button, TextField, Grid, Typography, Paper } from "@mui/material";
import { solveTreasure } from "../api";

interface HomeProps {
  onSolved: (res: { id: number; result: number }) => void;
}

export default function Home({ onSolved }: HomeProps) {
  const [n, setN] = useState(3);
  const [m, setM] = useState(3);
  const [p, setP] = useState(3);
  const [grid, setGrid] = useState<number[][]>(
    Array.from({ length: 3 }, () => Array(3).fill(1))
  );
  const [loading, setLoading] = useState(false);

  const handleSizeChange = (rows: number, cols: number) => {
    setN(rows);
    setM(cols);
    setGrid(
      Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => grid[i]?.[j] ?? 1)
      )
    );
  };

  const handleChangeCell = (i: number, j: number, val: string) => {
    const num = Number(val);
    const newGrid = grid.map((row, r) =>
      row.map((c, cIdx) => (r === i && cIdx === j ? num : c))
    );
    setGrid(newGrid);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = { n, m, p, grid };
      const data = await solveTreasure(payload);
      onSolved(data);
    } catch (err: any) {
      alert("Lỗi: " + (err.message || "Unknown"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Nhập thông tin</Typography>

      {/* Inputs n, m, p */}
      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item>
          <TextField
            type="number"
            label="Số hàng (n)"
            value={n}
            onChange={(e) => handleSizeChange(Number(e.target.value), m)}
          />
        </Grid>
        <Grid item>
          <TextField
            type="number"
            label="Số cột (m)"
            value={m}
            onChange={(e) => handleSizeChange(n, Number(e.target.value))}
          />
        </Grid>
        <Grid item>
          <TextField
            type="number"
            label="Số loại rương (p)"
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
          />
        </Grid>
      </Grid>

      
      <Typography variant="subtitle1" sx={{ mt: 2 }}>
        Ma trận ({n}x{m})
      </Typography>

      <Grid container spacing={1}>
        {grid.map((row, i) => (
          <Grid item xs={12} key={i}>
            <Grid container spacing={1}>
              {row.map((val, j) => (
                <Grid item key={j}>
                  <TextField
                    type="number"
                    value={val}
                    onChange={(e) => handleChangeCell(i, j, e.target.value)}
                    inputProps={{ min: 1, max: p }}
                    sx={{ width: 60 }}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        ))}
      </Grid>

      {/* Submit button */}
      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 3 }}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Đang tính..." : "Giải"}
      </Button>
    </Paper>
  );
}