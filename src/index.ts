import { initializeDiscord, discordClient } from "./discord";
import { initializeWhatsApp, whatsappClient } from "./whatsapp";

async function startBots() {
    try {
        // Conecta no WhatsApp e espera ficar pronto
        await initializeWhatsApp();

        // Só depois de o WhatsApp estar pronto, inicia o Discord
        // e passa a instância do cliente do WhatsApp para ele
        initializeDiscord(whatsappClient);
    } catch (err) {
        console.error("❌ Falha ao iniciar os bots:", err);
        process.exit(1);
    }
}

// Inicia a aplicação
startBots();
