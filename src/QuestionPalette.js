import React from "react";
import { Button, Grid } from "@mui/material";

function QuestionPalette({ answers, setIndex }) {
  return (
    <Grid container spacing={1}>
      {Array.from({ length: 20 }).map((_, i) => (
        <Grid item xs={3} key={i}>
          <Button
            variant="contained"
            color={answers[i] ? "success" : "inherit"}
            onClick={() => setIndex(i)}
          >
            {i + 1}
          </Button>
        </Grid>
      ))}
    </Grid>
  );
}

export default QuestionPalette;
