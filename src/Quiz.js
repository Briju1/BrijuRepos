import React, { useEffect, useState } from "react";
import { Grid, Card, CardContent, Button, Typography, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import QuestionPalette from "./QuestionPalette";

const TOTAL_TIME = 600; // 10 minutes

function Quiz({ questions, answers, setAnswers, setShowResult }) {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(TOTAL_TIME);

  useEffect(() => {
    if (time === 0) setShowResult(true);
    const t = setInterval(() => setTime(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [time, setShowResult]);

  const selectAnswer = (val) => {
    const updated = [...answers];
    updated[index] = val;
    setAnswers(updated);
  };

  return (
    <Grid container spacing={2} mt={2}>
      <Grid item xs={9}>
        <Card>
          <CardContent>
            <Typography color="error">
              Time Left: {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
            </Typography>

            <Typography variant="h6">
              Q{index + 1}. {questions[index].question}
            </Typography>

            <RadioGroup value={answers[index] || ""} onChange={(e) => selectAnswer(e.target.value)}>
              {questions[index].options.map((o, i) => (
                <FormControlLabel key={i} value={o} control={<Radio />} label={o} />
              ))}
            </RadioGroup>

            <Button variant="contained" onClick={() => setIndex(index + 1)} disabled={index === 19}>
              Next
            </Button>

            <Button color="error" sx={{ ml: 2 }} onClick={() => setShowResult(true)}>
              Submit Test
            </Button>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={3}>
        <QuestionPalette answers={answers} setIndex={setIndex} />
      </Grid>
    </Grid>
  );
}

export default Quiz;
