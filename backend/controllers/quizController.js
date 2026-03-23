exports.submitQuiz = async (req, res) => {
  const { answers } = req.body;

  let scores = { MPC: 0, BiPC: 0, Commerce: 0, Arts: 0 };

  answers.forEach(a => {
    scores[a.stream] += a.value;
  });

  let stream = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  res.json({ stream, scores });
};