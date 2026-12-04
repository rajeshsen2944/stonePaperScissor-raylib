const r = require("raylib");
const { texture } = require("./imageTexture");
const { scoreBoard } = require("../utils/score");
const { initWindow } = require("../utils/windowSetup");

const { configuration, windowSetup } = require("./config");
const { updateEntities } = require("../utils/updateEntities");
const { createEntities } = require("../utils/createEntities");
const { drawEntities, drawScoreBoard } = require("../utils/draw");

const setup = () => {
  const screen = initWindow(windowSetup);
  const config = configuration(texture);
  const score = scoreBoard(config.ENTITY_COUNTS);
  const entities = createEntities(config, screen);

  return {
    screen,
    config,
    entities,
    score,
  };
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

const update = (world) => {
  const { config, entities, score,screen } = world;
  updateEntities(
    entities,
    screen,
    config.entityRules,
    score,
  );
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  const { entities } = world;

  drawEntities(entities);
  drawScoreBoard(world.score);

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  running,
  teardown,
  update,
};
