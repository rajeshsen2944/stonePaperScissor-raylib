const r = require("raylib");

const drawEntities = (entities) => {
  entities.forEach((entity) => {
    const { position, texture, dim } = entity;
    const { x, y } = position;

    r.DrawTexturePro(
      texture,
      {
        x: 0,
        y: 0,
        width: texture.width,
        height: texture.height,
      },
      {
        x,
        y,
        width: dim,
        height: dim,
      },
      { x: 0, y: 0 },
      0,
      r.WHITE
    );
  });
};

const drawScoreBoard = (score) => {
  r.DrawText(`Stone: ${score.stone}`, 20, 20, 25, r.BLACK);
  r.DrawText(`Paper: ${score.paper}`, 20, 50, 25, r.BLACK);
  r.DrawText(`Scissors: ${score.scissors}`, 20, 80, 25, r.BLACK);

  for (const c in score) {
    if (c !== "score" && score[c] === score.score) {
      r.DrawRectangle(
        0,
        0,
        r.GetScreenWidth(),
        r.GetScreenHeight(),
        r.ColorAlpha(r.BLACK, 0.7),
      );
      r.DrawText("GAME OVER", 350, 400, 40, r.WHITE);
      r.DrawText(`${c} WINS`, 370, 450, 30, r.RED);
    }
  }
};
module.exports = {
  drawEntities,
  drawScoreBoard,
};
