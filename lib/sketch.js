const r = require("raylib");
const { configuration,windowSetup } = require("./config");
const { drawEntities } = require("../utils/draw");
const { initWindow } = require("../utils/windowSetup");
const { updateEntities } = require("../utils/updateEntities");
const { createEntities } = require("../utils/createEntities");
const { texture } = require("./imageTexture");

const setup = function () {
  const screen = initWindow(windowSetup());
  const config = configuration(texture());

  const entities = createEntities(
    config.ENTITY_COUNTS,
    config.ENTITY_TYPE,
    screen,
  );

  return {
    screen,
    config,
    entities,
  };
};

const running = function () {
  return !r.WindowShouldClose();
};

const teardown = function () {
  r.CloseWindow();
};

const update = function (world) {
  const { config, entities } = world;
  updateEntities(
    entities,
    r.GetScreenWidth(),
    r.GetScreenHeight(),
    config.entityRules,
  );
};

const draw = function (world) {
  const { entities } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawEntities(entities);

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  running,
  teardown,
  update,
};
