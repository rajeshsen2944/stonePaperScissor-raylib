const r = require("raylib")

const texture = function () {
  const paper = r.LoadImage("./lib/images/paper.png");
  const stone = r.LoadImage("./lib/images/stone.png");
  const ssr = r.LoadImage("./lib/images/ssr.png");


  return {
    stone:r.LoadTextureFromImage(paper),
    paper:r.LoadTextureFromImage(stone),
    scissor:r.LoadTextureFromImage(ssr),
  }
};

module.exports = {
  texture,
}