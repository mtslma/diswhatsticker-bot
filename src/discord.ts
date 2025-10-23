import { Client as DiscordClient, GatewayIntentBits, Message } from "discord.js";
import { Client as WhatsAppClient, MessageMedia } from "whatsapp-web.js";
import { DISCORD_TOKEN, WHATSAPP_NUMBER } from "./config";
import { processSticker } from "./sticker";

// Exporta o cliente já instanciado
export const discordClient = new DiscordClient({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMessages],
});

// Inicia o cliente do Discord e configura os listeners
export function initializeDiscord(whatsappClient: WhatsAppClient) {
    console.log("Iniciando cliente Discord...");

    discordClient.once("clientReady", () => {
        if (discordClient.user) {
            console.log(`🤖 Logado no Discord como ${discordClient.user.tag}`);
        }
    });

    // Listener de comando
    discordClient.on("messageCreate", (message) => {
        // Passa a mensagem e o cliente do WhatsApp para o handler
        onDiscordMessage(message, whatsappClient);
    });

    discordClient.login(DISCORD_TOKEN);
}

// Handler para novas mensagens do Discord
async function onDiscordMessage(message: Message, whatsappClient: WhatsAppClient) {
    if (message.author.bot) return;
    if (!message.content.startsWith("!sticker")) return;

    const attachment = message.attachments.first();
    if (!attachment) {
        return message.reply("❌ Envie uma imagem ou GIF junto com o comando `!figurinha`.");
    }

    try {
        const processingMsg = await message.reply("🪄 Criando figurinha...");

        // Processa a mídia
        const stickerMedia = await processSticker(attachment, message.id);

        if (!stickerMedia) {
            return processingMsg.edit("❌ Formato não suportado. Use PNG, JPG, GIF ou MP4.");
        }

        // Envia pelo WhatsApp
        if (whatsappClient.info?.wid) {
            await whatsappClient.sendMessage(WHATSAPP_NUMBER, stickerMedia, { sendMediaAsSticker: true });
            console.log("✅ Figurinha enviada com sucesso!");
            processingMsg.edit("✅ Figurinha enviada pro WhatsApp!");
        } else {
            processingMsg.edit("⚠️ WhatsApp ainda não está conectado, tente novamente em alguns segundos.");
        }
    } catch (err) {
        console.error("❌ Erro ao processar figurinha:", err);
        message.reply("❌ Erro ao processar a figurinha.");
    }
}
