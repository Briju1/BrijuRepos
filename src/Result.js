import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Result({ questions, answers }) {
  let correct = 0, wrong = 0, unanswered = 0;

  questions.forEach((q, i) => {
    if (!answers[i]) unanswered++;
    else if (answers[i] === q.correct) correct++;
    else wrong++;
  });

  const score = (correct * 1) - (wrong * 0.25);
  const percentage = ((correct / questions.length) * 100).toFixed(2);

  const downloadPDF = () => {
    html2canvas(document.getElementById("result")).then(canvas => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, 180, 160);
      pdf.save("Result.pdf");
    });
  };

  return (
    <Card id="result" sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h5">Result Sheet</Typography>
        <Typography>Correct: {correct}</Typography>
        <Typography>Wrong: {wrong}</Typography>
        <Typography>Unanswered: {unanswered}</Typography>
        <Typography>Score: {score}</Typography>
        <Typography>Percentage: {percentage}%</Typography>

        <Button variant="contained" sx={{ mt: 2 }} onClick={downloadPDF}>
          Download PDF
        </Button>
      </CardContent>
    </Card>
  );
}

export default Result;
