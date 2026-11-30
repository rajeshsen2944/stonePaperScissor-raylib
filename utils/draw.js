const r = require("raylib");

const drawEntities = function (entities) {
  for (const entity of entities) {
    const { position, radius, texture } = entity;
    const {x,y } = position;
    // r.DrawCircleV(position, radius, color);
    r.DrawTexture(texture, x, y, r.WHITE);
  }
};

module.exports = {
  drawEntities,
};
