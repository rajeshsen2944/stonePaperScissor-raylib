const sketch = require("./lib/sketch");

const loop = function loop(setup) {
  while (sketch.running()) {
    sketch.update(setup);
    sketch.draw(setup);
  }
};

const main = function main() {
  const setup = sketch.setup();
  loop(setup);
  sketch.teardown();
};

main();
