import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.event("member_joined_channel", async ({ event, say }) => {
  if (event.channel === process.env.CHANNEL_ID) {
    await say(`¡Bienvenido/a <@${event.user}>! 🎉`);
  }
});

// Palabra secreta
app.message(/sixseven/i, async ({ say }) => {
  await say("✨ ¡Descubriste la palabra secreta! Eres un/a crack 😎");
});

// Comando /dado
app.command("/dado", async ({ command, ack, respond }) => {
  await ack();
  const numero = Math.floor(Math.random() * 6) + 1;
  await respond({
    response_type: "in_channel",
    text: `🎲 <@${command.user_id}> lanzó el dado y sacó un *${numero}*`,
  });
});

(async () => {
  await app.start(process.env.PORT || 3000);
  app.logger.info("⚡️ Bolt app is running!");
})();