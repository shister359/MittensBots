
const mineflayer = require('mineflayer');
const { pathfinder, goals } = require('mineflayer-pathfinder');

const bot = mineflayer.createBot({
  host: 'oyna.melonya.net',
  port: 25565,
  username: 'Mittens1',
  version: '1.21.10'
});

bot.loadPlugin(pathfinder);

bot.once('spawn', () => {
  console.log('Mittens1 sunucuya bağlandı!');
});

bot.on('chat', (username, message) => {
  if (username === bot.username) return;

  if (message === 'takip et') {
    const player = bot.players[username]?.entity;

    if (player) {
      bot.pathfinder.setGoal(
        new goals.GoalFollow(player, 2),
        true
      );
    }
  }

  if (message === 'dur') {
    bot.pathfinder.setGoal(null);
  }
});

bot.on('kicked', reason => {
  console.log('Sunucudan çıkarıldı:', reason);
});

bot.on('error', err => {
  console.log('Hata:', err.message);
});
