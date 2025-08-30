import { useCallback, useState } from "react";
import QUESTIONS from "../ques.js";
import IMG from "../assets/quiz-complete.png"
import QuestionTimer from "./QuestionTimer.jsx";

export default function Quiz() {
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const activeQuesNo = selectedAnswers.length;

  const handleAnswer = useCallback((answer)=>{
    setSelectedAnswers((prevAnswers) => [...prevAnswers, answer]);
  },[])

  
  
  const quizCompletionCheck = activeQuesNo===QUESTIONS.length;
  
  if (quizCompletionCheck){
      return <div id="summary">
        <img src={IMG} alt="Trophy"/>
        <h2>QUIZ COMPLETED!</h2>
    </div>
  }
  const currentQuestion = QUESTIONS[activeQuesNo];

  const shuffledAns = [...QUESTIONS[activeQuesNo].answers]
  shuffledAns.sort(()=>Math.random()-0.5)

  const handleSkip = useCallback(()=> handleAnswer(null),[handleAnswer])

  return (
    <div id="quiz">
      <div id="question">
        <QuestionTimer key={activeQuesNo} timeout={5000} onTimeout={handleSkip}/>
        <h2>{currentQuestion.text}</h2>
        <ul>
          {shuffledAns.map((answer) => (
            <li key={answer} className="answer">
              <button onClick={() => handleAnswer(answer)}>{answer}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
