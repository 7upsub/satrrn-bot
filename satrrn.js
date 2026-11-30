const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, InteractionContextType, ApplicationIntegrationType } = require('discord.js');
const fs = require('fs');
const path = require('path');

const TOKEN = process.env.TOKEN || 'YOUR_BOT_TOKEN';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const factsPath = path.join(__dirname, 'facts.txt');
const ROBLOX_FACTS = fs.readFileSync(factsPath, 'utf-8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);

// Shared reply logic for both text commands and slash commands
async function getSatrrnReply(subcommand, channel = null) {
    if (subcommand === 'ban') {
        return pickRandom(['fuck no', 'ban wave incoming', 'nah bro u gotta get premium twin✌️']);
    }
    if (subcommand === 'nuke') {
        return pickRandom(['NORTH KOREAN NUKE INCOMING!!⚠️', 'nah i aint nuking shii instead ima ban yo ass', 'Error 192: I aint doing SHII FOR UR FATASS']);
    }
    if (subcommand === 'fact') {
        return pickRandom(ROBLOX_FACTS);
    }
    if (subcommand === 'fucku') {
        return pickRandom(['jarvis leak his address', 'im banning ur ass']);
    }
    if (subcommand === 'address') {
        return pickRandom(['123 Sesame Street', 'Springfield Elementary', 'how tf am i supposed to know im just a dumb bass bot :\\']);
    }
    if (subcommand === 'wsg') {
        return pickRandom(['yo wsg twinny', 'super duper salutations my good sir', 'hello']);
    }
    if (subcommand === 'what') {
        return pickRandom(['tf did i say?', 'stfu i didnt say shi twin', 'bruvhub.']);
    }
    if (subcommand === 'discord') {
        if (channel && channel.guild) {
            try {
                const invite = await channel.createInvite({ maxAge: 2592000, unique: false });
                return `join the roblox revival discord my bruvhub! ${invite.url}`;
            } catch (err) {
                return 'join the roblox revival discord my bruvhub! https://discord.gg';
            }
        }
        return 'join the roblox revival discord my bruvhub! https://discord.gg';
    }
    return null;
}

// Register /satrrn slash command for Servers, DMs, and Group DMs
const commands = [
    new SlashCommandBuilder()
        .setName('satrrn')
        .setDescription('Satrrn commands')
        .setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
        .setContexts(InteractionContextType.Guild, InteractionContextType.BotDM, InteractionContextType.PrivateChannel)
        .addStringOption(opt =>
            opt.setName('action')
                .setDescription('Choose what Satrrn says')
                .setRequired(true)
                .addChoices(
                    { name: 'ban this guy', value: 'ban' },
                    { name: 'nuke this mfer', value: 'nuke' },
                    { name: 'gimme a fun fact', value: 'fact' },
                    { name: 'fuck u', value: 'fucku' },
                    { name: 'whats my address', value: 'address' },
                    { name: 'wsg', value: 'wsg' },
                    { name: 'what', value: 'what' },
                    { name: 'discord', value: 'discord' }
                )
        )
].map(cmd => cmd.toJSON());

client.once('ready', async () => {
    console.log(`✅ Satrrn bot is online as ${client.user.tag}!`);
    const rest = new REST({ version: '10' }).setToken(TOKEN);
    await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
    console.log('✅ Slash commands registered for Servers & Group DMs!');
});

// Handles /satrrn in Group DMs and Servers
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand() || interaction.commandName !== 'satrrn') return;
    const action = interaction.options.getString('action');
    const reply = await getSatrrnReply(action, interaction.channel);
    if (reply) await interaction.reply(reply);
});

// Handles -satrrn text commands in Servers
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    const msg = message.content.toLowerCase().trim();

    const map = {
        '-satrrn ban this guy': 'ban',
        '-satrrn nuke this mfer': 'nuke',
        '-satrrn gimme a fun fact': 'fact',
        '-satrrn fuck u': 'fucku',
        '-satrrn whats my address': 'address',
        '-satrrn wsg': 'wsg',
        '-satrrn what': 'what',
        '-satrrn discord': 'discord'
    };

    if (map[msg]) {
        const reply = await getSatrrnReply(map[msg], message.channel);
        if (reply) await message.channel.send(reply);
    }
});

client.login(MTU3NDYwNjcxMDM5NDQ2MjIzOA.GxEbyy.I40per3hrZEq_rURk0PqXwKpHZ096Z9e6lwPd4);
// Mini web server so Render's free tier keeps the bot alive
const http = require('http');
http.createServer((req, res) => {
    res.writeHead(200);
    res.end('Satrrn bot is alive!');
}).listen(process.env.PORT || 3000);

