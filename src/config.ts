import dotenv from "dotenv";
dotenv.config();

// Carrega as variáveis de ambiente e já exporta
export const DISCORD_TOKEN = process.env.DISCORD_TOKEN!;
export const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER!;

if (!DISCORD_TOKEN || !WHATSAPP_NUMBER) {
    console.error("Erro: Variáveis de ambiente DISCORD_TOKEN ou WHATSAPP_NUMBER não definidas no arquivo .env");
    process.exit(1);
}
