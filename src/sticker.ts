import fs from "fs";
import fetch from "node-fetch";
import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "@ffmpeg-installer/ffmpeg";
import { MessageMedia } from "whatsapp-web.js";
import { Attachment } from "discord.js";
import sharp from "sharp";

// Configuração do FFMPEG
ffmpeg.setFfmpegPath(ffmpegPath.path);

// Converte um buffer de GIF/Vídeo para um sticker animado em WebP
async function convertAnimated(buffer: Buffer, id: string): Promise<MessageMedia> {
    const inputFile = `./temp_${id}.tmp`;
    const outputFile = `./sticker_${id}.webp`;

    fs.writeFileSync(inputFile, buffer);

    return new Promise((resolve, reject) => {
        ffmpeg(inputFile)
            .outputOptions([
                "-vcodec libwebp",
                "-filter:v fps=fps=15,scale=512:512:force_original_aspect_ratio=increase,crop=512:512", // Redimensiona e corta para 512x512
                "-loop 0",
                "-preset default",
                "-an",
                "-vsync 0",
            ])
            .toFormat("webp")
            .save(outputFile)
            .on("end", () => {
                const data = fs.readFileSync(outputFile, { encoding: "base64" });
                fs.unlinkSync(inputFile);
                if (fs.existsSync(outputFile)) {
                    // Verifica antes de deletar
                    fs.unlinkSync(outputFile);
                }
                resolve(new MessageMedia("image/webp", data));
            })
            .on("error", (err: Error) => {
                console.error("Erro no FFmpeg ao converter animado:", err.message);
                fs.unlinkSync(inputFile);
                if (fs.existsSync(outputFile)) {
                    fs.unlinkSync(outputFile);
                }
                reject(err);
            });
    });
}

// Processa o anexo do Discord e o transforma em MessageMedia do WhatsApp
export async function processSticker(attachment: Attachment, messageId: string): Promise<MessageMedia | null> {
    const mime = attachment.contentType;

    // Baixa o anexo
    const response = await fetch(attachment.url);
    const buffer = Buffer.from(await response.arrayBuffer());

    if (mime === "image/gif" || mime?.startsWith("video/")) {
        // GIF ou vídeo animado
        return await convertAnimated(buffer, messageId);
    } else if (mime?.startsWith("image/")) {
        // Imagem estática (PNG, JPG, etc)
        const processedBuffer = await sharp(buffer)
            .resize(512, 512, {
                fit: "cover", // Isso faz o "crop inteligente" e não deixa a figurinha ficar "wide"
                position: "centre", // Centraliza o corte
            })
            .webp({ quality: 100 }) // Converte para WebP
            .toBuffer();

        // Pra imagens estáticas o WhatsApp prefere WEBP diretamente
        return new MessageMedia("image/webp", processedBuffer.toString("base64"));
    } else {
        // Se o formato não for suportado não retorna nada
        return null;
    }
}
