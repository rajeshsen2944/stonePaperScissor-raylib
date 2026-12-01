const createEntity = function (screen, entity) {
  const { type, texture } = entity;
  const { WIN_WIDTH: width, WIN_HEIGHT: height } = screen;
  const radius = 10;

  const x = randomBetween(radius, width - radius);
  const y = randomBetween(radius, height - radius);
  const velocityX =
    Math.random() < 0.5 ? randomBetween(-400, -200) : randomBetween(200, 400);
  const velocityY =
    Math.random() < 0.5 ? randomBetween(-400, -200) : randomBetween(200, 400);

  return {
    type,
    position: {
      x,
      y,
    },
    velocity: {
      x: velocityX,
      y: velocityY,
    },
    texture,
    radius,
    // color,
  };
};

const randomBetween = function (min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const createEntities = function (noOfEntities, types, screen) {
  const entities = [];

  for (const entity of types) {
    const count = noOfEntities[entity.type] ?? 0;
    
    for (let i = 0; i < count; i++) {
      entities.push(createEntity(screen, entity));
    }
  }

  return entities;
};

module.exports = {
  createEntities,
};
