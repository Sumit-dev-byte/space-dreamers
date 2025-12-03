function submitQuiz(){
  let score = 0;
  const answers = {
    q1: "Saturn",
    q2: "Andromeda",
    q3: "Olympus Mons",
    q4: "Valentina Tereshkova",
    q5: "8 minutes",
    q6: "Voyager 1",
    q7: "Venus",
    q8: "Sputnik 1",
    q9: "Jupiter",
    q10: "Venus"
  };

  for(let i=1;i<=10;i++){
    let q = document.querySelector(`input[name="q${i}"]:checked`);
    if(q && q.value === answers[`q${i}`]){
      score++;
    }
  }

  document.getElementById("result").innerText = `You scored ${score} / 10`;
}
