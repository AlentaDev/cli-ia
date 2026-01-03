import readline from "readline";
import { googleAI } from "@genkit-ai/google-genai";
import { tavily } from "@tavily/core";
import chalk from "chalk";
import dotenv from "dotenv";
import { genkit } from "genkit/beta";
import { createChatAgent } from "./src/agents.js";
import ora from "ora";

dotenv.config();

async function startInteractive() {
  try {
    const TAVILY_API_KEY = process.env.TAVILY_API_KEY;
    if (!TAVILY_API_KEY) {
      throw new Error("TAVILY_API_KEY is not set");
    }

    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    if (!GOOGLE_API_KEY) {
      throw new Error("GOOGLE_API_KEY is not set");
    }

    const client = tavily({ apiKey: TAVILY_API_KEY });

    const ai = genkit({
      plugins: [googleAI({ apiKey: GOOGLE_API_KEY })],
    });

    //crear agente con historial de chat
    const chat = createChatAgent(
      ai,
      client,
      googleAI.model("gemini-2.5-flash")
    );

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: chalk.green.bold(
        '\n💬 Ask a question (or type "exit" to quit): '
      ),
      terminal: true,
    });

    console.log(
      chalk.cyan.bold(
        "\n╔════════════════════════════════════════════════════╗"
      )
    );
    console.log(
      chalk.cyan.bold("║   Welcome to Perplexity CLI - Interactive Mode     ║")
    );
    console.log(
      chalk.cyan.bold("╚════════════════════════════════════════════════════╝")
    );
    console.log(
      chalk.gray("Type your questions and get AI-powered answers with sources!")
    );
    console.log(chalk.gray("Chat history is maintained during this session."));
    console.log(chalk.gray("Commands: exit, quit, or press Ctrl+C to leave\n"));

    rl.prompt();

    rl.on("line", async (line) => {
      const query = line.trim();

      // El usuario no ha introducido nada
      if (!query) {
        rl.prompt();
        return;
      }

      // Comandos para salir
      if (query.toLowerCase() === "exit" || query.toLowerCase() === "quit") {
        console.log(chalk.yellow("\n👋 Exiting from Perplexity CLI. Goodbye!"));
        rl.close();
        return;
      }

      rl.pause(); // Pausar la entrada para evitar múltiples preguntas simultáneas

      let spinner;
      try {
        spinner = ora("🤖 Thinking...").start();
        // Realizar la consulta al agente de chat
        const { text } = await chat.send(query);
        spinner.succeed("✅ Answer received!\n");

        //mostrar la respuesta (simulada aquí)
        console.log(chalk.blue.bold("🤖 Answer:"));
        console.log(chalk.white(text + "\n"));
      } catch (error) {
        if (spinner)
          spinner.fail("❌ Error occurred while getting the answer.");
        console.error(chalk.red("Error: " + error.message + "\n"));
      } finally {
        rl.resume(); // Reanudar la entrada
        rl.prompt();
      }
    });
  } catch (error) {
    console.error(chalk.red("\n❌ Error: " + error.message));

    if (error.message.includes("TAVILY_API_KEY")) {
      console.log(
        chalk.yellow(
          "\n💡 Please set your TAVILY_API_KEY in the .env file to use this application.\n"
        )
      );
    }

    if (error.message.includes("GOOGLE_API_KEY")) {
      console.log(
        chalk.yellow(
          "\n💡 Please set your GOOGLE_API_KEY in the .env file to use this application.\n"
        )
      );
    }

    process.exit(1);
  }
}

startInteractive();
