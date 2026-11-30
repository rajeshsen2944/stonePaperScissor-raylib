const r = require("raylib");

const initWindow = function (screen) {
  const {
    LOG,
    WIN_FPS,
    WIN_HEIGHT,
    WIN_WIDTH,
    WIN_POSITION_X,
    WIN_POSITION_Y,
    TITLE
  } = screen;

  r.SetTraceLogLevel(LOG);
  r.InitWindow(WIN_WIDTH, WIN_HEIGHT, TITLE);
  r.SetTargetFPS(WIN_FPS);
  r.SetWindowPosition(WIN_POSITION_X, WIN_POSITION_Y);
  return screen;
};

module.exports = {
  initWindow,
};
