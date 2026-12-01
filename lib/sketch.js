const r = require("raylib");
const { configuration,windowSetup } = require("./config");
const { drawEntities,drawScoreBoard } = require("../utils/draw");
const { initWindow } = require("../utils/windowSetup");
const { updateEntities } = require("../utils/updateEntities");
const { createEntities } = require("../utils/createEntities");
const { texture } = require("./imageTexture");
const { scoreBoard } = require("../utils/score");

const setup = function () {
  const screen = initWindow(windowSetup());
  const config = configuration(texture());
  const score = scoreBoard(config.ENTITY_COUNTS);

  const entities = createEntities(
    config.ENTITY_COUNTS,
    config.ENTITY_TYPE,
    screen,
  );

  return {
    screen,
    config,
    entities,
    score,
  };
};

const running = function () {
  return !r.WindowShouldClose();
};

const teardown = function () {
  r.CloseWindow();
};

const update = function (world) {
  const { config, entities,score } = world;
  updateEntities(
    entities,
    r.GetScreenWidth(),
    r.GetScreenHeight(),
    config.entityRules,
    score
  );
};

const draw = function (world) {
  const { entities } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawEntities(entities);
  drawScoreBoard(world.score)

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  running,
  teardown,
  update,
};
