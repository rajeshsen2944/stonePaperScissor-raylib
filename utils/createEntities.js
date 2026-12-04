const createEntity = (screen, entity) => {
  const { type, texture } = entity;
  const { WIN_WIDTH: width, WIN_HEIGHT: height } = screen;
  const dim = 60;

  const x = randomBetween(0, width-dim);
  const y = randomBetween(0, height-dim);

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
    dim,
  };
};

const randomBetween = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const createEntities = (config, screen) => {
  const { ENTITY_COUNTS: noOfEntities, ENTITY_TYPE: types } = config;
  let entities = [];

  types.forEach((entity) => {
    const count = noOfEntities[entity.type] ?? 0;

    for (let i = 0; i < count; i++) {
      entities.push(createEntity(screen, entity));
    }
  });

  return entities;
};

module.exports = {
  createEntities,
};
