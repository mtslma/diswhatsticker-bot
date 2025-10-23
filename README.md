# DisWhatSticker-Bot

Bot que integra Discord e WhatsApp. Ele permite o envio de imagens, GIFs ou vídeos no Discord com o comando `!sticker` e o bot converte essas mídias em figurinhas, que são enviadas diretamente para um número de WhatsApp configurado.

O bot suporta:

-   PNG e JPG → enviado como sticker estático
-   GIF e pequenos vídeos MP4 → convertido para WebP animado e enviado como sticker animado

---

## Funcionalidades

1. **Comando `!sticker` no Discord**:
    - Envia uma imagem ou GIF junto com o comando.
    - Cria uma figurinha e envia para o WhatsApp.
2. **Suporte a stickers animados**:
    - GIFs e vídeos curtos são convertidos automaticamente para WebP animado.
3. **Conexão segura com WhatsApp**:
    - Usa WhatsApp Web via `whatsapp-web.js`.
    - Sessão persistente com `LocalAuth`.

---

## Requisitos

-   Node.js >= 22
-   npm
-   Discord Bot Token
-   Número do WhatsApp para envio de stickers

---

## Instalação e Setup Local

1. Clone o repositório:

    ```
    git clone https://github.com/mtslma/diswhatsticker-bot
    cd diswhatsticker-bot
    ```

2. Instale dependências:

    ```
    npm install
    ```

3. Crie um arquivo `.env` na raiz do projeto:

    ```
    DISCORD_TOKEN=seu_token_do_discord
    WHATSAPP_NUMBER=seu_numero_wa_com_ddd
    ```

    Exemplo de número do WhatsApp: (não incluir o sinal de `+`)

    ```
    WHATSAPP_NUMBER=5511999999999
    ```

4. Rodar em modo desenvolvimento:
    ```
    npm run dev
    ```

-   O bot exibirá um QR Code no terminal para autenticar o WhatsApp.
-   O Discord também será inicializado e estará pronto para receber comandos.

5. Build e execução para produção:
    ```
    npm run build
    npm start
    ```

---

## Observações

-   Certifique-se de escanear o QR Code apenas no número do WhatsApp configurado no `.env`.
-   O bot não deve ser usado para automação em massa de mensagens, para evitar bloqueios e banimentos.
-   GIFs grandes podem demorar para processar, pois são convertidos para WebP animado.

---

## Scripts Disponíveis

| Script          | Descrição                                                   |
| --------------- | ----------------------------------------------------------- |
| `npm run dev`   | Roda o bot em modo desenvolvimento com hot reload (ts-node) |
| `npm run build` | Compila o TypeScript para JavaScript em `dist/`             |
| `npm start`     | Roda o bot compilado em produção (`dist/index.js`)          |

---
