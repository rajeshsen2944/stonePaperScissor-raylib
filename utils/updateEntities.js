const { GetFrameTime } = require("raylib");

const updateEntities = function (
  entities,
  screenWidth,
  screenHeight,
  rules,
  score,
) {
  const dt = GetFrameTime();

  for (const entity of entities) {
    const { velocity, position } = entity;
    updatePosition(position, velocity, dt);
    bounceOffWalls(entity, screenWidth, screenHeight);
  }
  checkEntityCollisions(entities, rules, score);
};

const bounceOffWalls = function (entity, screenWidth, screenHeight) {
  const { position, velocity, radius } = entity;

  if (position.x - radius < 0) {
    position.x = radius;
    velocity.x = Math.abs(velocity.x);
  }

  if (position.x + radius > screenWidth) {
    position.x = screenWidth - radius;
    velocity.x = -Math.abs(velocity.x);
  }

  if (position.y - radius < 0) {
    position.y = radius;
    velocity.y = Math.abs(velocity.y);
  }

  if (position.y + radius > screenHeight) {
    position.y = screenHeight - radius;
    velocity.y = -Math.abs(velocity.y);
  }
};

const updatePosition = function (position, velocity, dt) {
  position.x += velocity.x * dt;
  position.y += velocity.y * dt;
};
const convertEntity = function (winner, loser, score) {
  score[loser.type]--;
  score[winner.type]++;

  loser.type = winner.type;
  loser.texture = winner.texture;
};
const convertEntityTypes = function (entitiesA, entitiesB, rules, score) {
  if (rules[entitiesA.type] === entitiesB.type) {
    convertEntity(entitiesA, entitiesB, score);
    return;
  }

  if (rules[entitiesB.type] === entitiesA.type) {
    convertEntity(entitiesB, entitiesA, score);
  }
};
const checkEntityCollisions = function (entities, rules, score) {
  for (let i = 0; i < entities.length; i++) {
    for (let j = i + 1; j < entities.length; j++) {
      const entityA = entities[i];
      const entityB = entities[j];

      if (checkCollision(entityA, entityB)) {
        convertEntityTypes(entityA, entityB, rules, score);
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
