import React, { useState } from "react";
import { Container, Typography, Switch } from "@mui/material";
import Quiz from "./Quiz";
import Result from "./Result";
import questions from "./questions";

function App() {
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [dark, setDark] = useState(false);

  return (
    <Container maxWidth="lg" sx={{ bgcolor: dark ? "#121212" : "#fff", minHeight: "100vh" }}>
      <Typography variant="h4" align="center" mt={3} color={dark ? "#fff" : "#000"}>
        Computer Science Mock Test
      </Typography>

      <Switch onChange={() => setDark(!dark)} /> Dark Mode

      {!showResult ? (
        <Quiz
          questions={questions}
          answers={answers}
          setAnswers={setAnswers}
          setShowResult={setShowResult}
          dark={dark}
        />
      ) : (
        <Result questions={questions} answers={answers} />
      )}
    </Container>
  );
}

export default App;
