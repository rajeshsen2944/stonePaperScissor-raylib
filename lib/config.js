const r = require("raylib");

const windowSetup = function () {
  return {
    TITLE: "Stone Paper Scissor",
    WIN_WIDTH: 1000,
    WIN_HEIGHT: 1000,
    WIN_FPS: 50,
    WIN_POSITION_X: 500,
    WIN_POSITION_Y: 0,
    LOG: r.LOG_NONE,
  };
};
const configuration = function (textures) {
  for (const texture in textures) {
    textures[texture].height = 40;
    textures[texture].width = 40;
  }

  return {
    screenSetup: {
      TITLE: "Stone Paper Scissor",
      WIN_WIDTH: 1000,
      WIN_HEIGHT: 1000,
      WIN_FPS: 50,
      WIN_POSITION_X: 500,
      WIN_POSITION_Y: 0,
      LOG: r.LOG_NONE,
    },
    ENTITY_TYPE: [
      { type: "stone", texture: textures.stone },
      { type: "paper", texture: textures.paper },
      { type: "scissors", texture: textures.scissor },
    ],

    ENTITY_COUNTS: {
      stone: 66,
      paper: 66,
      scissors: 66,
    },
    entityRules: {
      stone: "paper",
      paper: "scissors",
      scissors: "stone",
    },
  };
};

module.exports = {
  configuration,
  windowSetup,
  // createEntity,
};
