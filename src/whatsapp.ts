import pkg from "whatsapp-web.js";
const { Client: WhatsAppClient, LocalAuth, MessageMedia } = pkg;

// Inicializa o cliente do WhatsApp
export const whatsappClient = new WhatsAppClient({
    authStrategy: new LocalAuth({ dataPath: "./session" }), // Guarda as informações da sessão
    puppeteer: {
        headless: true, // Isso aqui evita abrir o navegador
        args: ["--no-sandbox", "--disable-setuid-sandbox"], // Configurações para rodar em ambientes restritos
    },
});

// Evento pra escanear o QR Code
whatsappClient.on("qr", (qr: string) => {
    console.clear();
    console.log("📱 Escaneie o QR Code no WhatsApp:");
    // Importa o qrcode-terminal pra gerar o QR Code direto no terminal
    import("qrcode-terminal").then((qrcode) => qrcode.default.generate(qr, { small: true }));
});

// Evento quando o WhatsApp está pronto
whatsappClient.on("ready", () => console.log("✅ WhatsApp pronto!"));

// Evento quando ocorre falha na autenticação
whatsappClient.on("auth_failure", (msg: string) => console.error("❌ Falha na autenticação:", msg));

// Evento quando a sessão é desconectada
whatsappClient.on("disconnected", (reason: string) => console.log("⚠️ WhatsApp desconectado:", reason));

// Função pra iniciar o WhatsApp
export async function initializeWhatsApp(): Promise<void> {
    await whatsappClient.initialize();
}

// Função para enviar uma figurinha pra um número específico (tô usando o meu mesmo, mas daria pra configurar depois pra pessoa escolher o número que vai receber)
export async function sendSticker(number: string, sticker: InstanceType<typeof MessageMedia>): Promise<void> {
    // Garante que o WhatsApp esteja conectado antes de enviar
    if (!whatsappClient.info?.wid) throw new Error("WhatsApp não conectado");

    // Envia o sticker para o número informado
    await whatsappClient.sendMessage(number, sticker, { sendMediaAsSticker: true });
}

// Exporta MessageMedia para ser usado em outros módulos
export { MessageMedia };
