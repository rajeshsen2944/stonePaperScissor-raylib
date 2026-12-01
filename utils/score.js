const scoreBoard = function (count) {
  const score = Object.values(count).reduce((a, result) => {
    return a + result;
  }, 0);
  return {
    ...count,
    score,
  };
};

module.exports = {
  scoreBoard,
};
