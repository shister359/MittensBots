const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'SUNUCU_IP',
  port: 25565,
  username: 'Mittens1',
  version: '1.21.10'
});

bot.on('chat', (username, message) => {
  if (username === bot.username) return;

  if (message === 'takip et') {
    const player = bot.players[username]?.entity;
    if (player) {
      bot.pathfinder.setGoal(
        new (require('mineflayer-pathfinder').goals.GoalFollow)(player, 2),
        true
      );
    }
  }
});
