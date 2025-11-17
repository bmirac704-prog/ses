require('dotenv').config(); // .env dosyasını oku
const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');
const express = require('express');

// CONFIG
const TOKEN = process.env.TOKEN;
const GUILD_ID = process.env.GUILD_ID;
const VOICE_CHANNEL_ID = process.env.VOICE_CHANNEL_ID;
const PORT = process.env.PORT || 5000;

// Bot oluştur
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// Keepalive server
const app = express();
app.get('/', (req, res) => res.send('Bot alive! 💖'));
app.listen(PORT, () => console.log(`Keepalive server çalışıyor → Port: ${PORT}`));

// Bot hazır olunca ses kanalına bağlan
client.once('ready', () => {
  console.log(`${client.user.tag} Aktif! 💕`);

  const guild = client.guilds.cache.get(GUILD_ID);
  if (!guild) return console.log("Sunucu bulunamadı");

  const channel = guild.channels.cache.get(VOICE_CHANNEL_ID);
  if (!channel) return console.log("Ses kanalı bulunamadı");

  joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator
  });

  console.log("Ses kanalına bağlandı 🎧");
});

client.login(TOKEN);
