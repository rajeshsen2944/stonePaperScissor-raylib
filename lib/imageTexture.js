const r = require("raylib");

const texture = () => {
  const paper = r.LoadImage("./lib/images/paper.png");
  const stone = r.LoadImage("./lib/images/stone.png");
  const ssr = r.LoadImage("./lib/images/ssr.png");

  const load = {
    paper: r.LoadTextureFromImage(paper),
    stone: r.LoadTextureFromImage(stone),
    scissor: r.LoadTextureFromImage(ssr),
  };
  r.UnloadImage(stone);
  r.UnloadImage(ssr);
  r.UnloadImage(paper);
  return load;
};

module.exports = {
  texture,
};
