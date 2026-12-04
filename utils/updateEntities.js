const { GetFrameTime, CheckCollisionRecs } = require("raylib");

const updateObject = (updatePos, bounceOffWalls, entity, screen, dt) => {
  const { velocity, position } = entity;

  updatePos(position, velocity, dt);
  bounceOffWalls(entity, screen);
};

const updateEntities = (entities, screen, rules, score) => {
  const dt = GetFrameTime();

  entities.forEach((entity) => {
    updateObject(updatePosition, bounceOffWalls, entity, screen, dt);
  });

  checkEntityCollisions(entities, rules, score);
};

const bounceOffWalls = (entity, screen) => {
  const { position, velocity, dim } = entity;
  const { WIN_WIDTH: width, WIN_HEIGHT: height } = screen;

  if (position.x < 0) {
    position.x = 0;
    velocity.x = Math.abs(velocity.x);
  }

  if (position.x+dim > width) {
    position.x = width - dim;
    velocity.x = -Math.abs(velocity.x);
  }

  if (position.y < 0) {
    position.y = 0;
    velocity.y = Math.abs(velocity.y);
  }

  if (position.y+dim > height) {
    position.y = height - dim;
    velocity.y = -Math.abs(velocity.y);
  }
};

const updatePosition = (position, velocity, dt) => {
  position.x += velocity.x * dt;
  position.y += velocity.y * dt;
};

const convertEntity = (winner, loser, score) => {
  score[loser.type]--;
  score[winner.type]++;

  loser.type = winner.type;
  loser.texture = winner.texture;
};

const convertEntityTypes = (entityA, entityB, rules, score) => {
  if (rules[entityA.type] === entityB.type) {
    convertEntity(entityB, entityA, score);
    return;
  }
  
  if (rules[entityB.type] === entityA.type) {
    convertEntity(entityA, entityB, score);
    return;
  }
};

const checkEntityCollisions = (entities, rules, score) => {
  for (let i = 0; i < entities.length; i++) {
    for (let j = i + 1; j < entities.length; j++) {
      const entityA = entities[i];
      const entityB = entities[j];

      if (entityA.type !== entityB.type && checkCollision(entityA, entityB)) {
        convertEntityTypes(entityA, entityB, rules, score);
      }
    }
  }
};

const checkCollision = (a, b) => {
  const enA = {
    x: a.position.x,
    y: a.position.y,
    height: a.dim,
    width:  a.dim,
  };
  const enB = {
    x: b.position.x,
    y: b.position.y,
    height: b.dim,
    width:  b.dim,
  };
  return CheckCollisionRecs(enA, enB);
};

module.exports = {
  updateEntities,
};
