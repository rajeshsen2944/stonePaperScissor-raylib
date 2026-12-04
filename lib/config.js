const r = require("raylib");

const windowSetup = () => ({
  TITLE: "Stone Paper Scissor",
  WIN_WIDTH: 1000,
  WIN_HEIGHT: 1000,
  WIN_FPS: 50,
  WIN_POSITION_X: 500,
  WIN_POSITION_Y: 0,
  LOG: r.LOG_NONE,
});

const configuration = (textures) => {
  const t = textures();
  for (const texture in t) {
    t[texture].height = 40;
    t[texture].width = 40;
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
      { type: "stone", texture: t.stone },
      { type: "paper", texture: t.paper },
      { type: "scissors", texture: t.scissor },
    ],

    ENTITY_COUNTS: {
      stone: 30,
      paper: 30,
      scissors: 30,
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
};
