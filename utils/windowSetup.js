const r = require("raylib");

const initWindow = function (screen) {
  const s = screen();

  r.SetTraceLogLevel(s.LOG);
  r.InitWindow(s.WIN_WIDTH, s.WIN_HEIGHT, s.TITLE);
  r.SetTargetFPS(s.WIN_FPS);
  r.SetWindowPosition(s.WIN_POSITION_X, s.WIN_POSITION_Y);
  return s;
};

module.exports = {
  initWindow,
};
