const { GetFrameTime } = require("raylib");

const updateEntities = function (entities, screenWidth, screenHeight, rules) {
  const dt = GetFrameTime();

  for (const entity of entities) {
    const { velocity, position } = entity;
    updatePosition(position, velocity, dt);
    bounceOffWalls(entity, screenWidth, screenHeight);
  }
  checkEntityCollisions(entities, rules);
};

const isOutOfBounds = function (position, boundary, radius) {
  return position <= radius || position >= boundary - radius;
};

const bounceOffWalls = function (entity, screenWidth, screenHeight) {
  const { position, velocity, radius } = entity;

  if (isOutOfBounds(position.x, screenWidth, radius)) {
    velocity.x *= -1;
  }

  if (isOutOfBounds(position.y, screenHeight, radius)) {
    velocity.y *= -1;
  }
};

const updatePosition = function (position, velocity, dt) {
  position.x += velocity.x * dt;
  position.y += velocity.y * dt;
};
const convertEntityTypes = function (entitiesA, entitiesB, rules) {
  if (rules[entitiesA.type] === entitiesB.type) {
    entitiesB.type = entitiesA.type;
    entitiesB.texture = entitiesA.texture;
    return;
  }
  if (rules[entitiesB.type] === entitiesA.type) {
    entitiesA.type = entitiesB.type;
    entitiesA.texture = entitiesB.texture;
    return;
  }
};
const checkEntityCollisions = function (entities, rules) {
  for (let i = 0; i < entities.length; i++) {
    for (let j = i + 1; j < entities.length; j++) {
      const entityA = entities[i];
      const entityB = entities[j];

      if (checkCollision(entityA, entityB)) {
        convertEntityTypes(entityA, entityB, rules);
      }
    }
  }
};
const checkCollision = function (a, b) {
  const dx = b.position.x - a.position.x;
  const dy = b.position.y - a.position.y;
  const distance = dx * dx + dy * dy;

  return distance < (a.radius + b.radius) ** 2;
};
module.exports = {
  updateEntities,
};
