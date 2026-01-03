import { z } from "zod";
import { searchWeb } from "./search.js";

export function createSearchTool(ai, client) {
  return ai.defineTool(
    {
      name: "searchWeb",
      description:
        "Search the web for current information. Call this tool with the search query to get up-to-date information from the internet.",
      inputSchema: z.object({
        query: z
          .string()
          .describe("The search query string to look up on the web."),
      }),
      outputSchema: z
        .string()
        .describe("The search results as a formatted string."),
    },
    async (input) => {
      console.log("Tool input:", JSON.stringify(input, null, 2));
      console.log("Input query:", input.query);
      // Realizar la búsqueda web utilizando el cliente
      const searchResults = await searchWeb(client, input.query, 5);

      // Format search results for the model
      const formattedResults = searchResults.results
        .map((result, index) => {
          return `[${index + 1}] ${result.title}\nURL: ${
            result.url
          }\nContent: ${result.content}\n`;
        })
        .join("\n");

      return formattedResults;
    }
  );
}

export function createChatAgent(ai, client, model) {
  // Crear Tool
  const searchTool = createSearchTool(ai, client);

  // Crear agente de chat con la Tool
  const searchPrompt = ai.definePrompt({
    name: "searchPrompt",
    description:
      "Use this prompt to answer user queries by searching the web for relevant information.",
    model: model,
    input: {
      schema: z.object({
        query: z
          .string()
          .min(1)
          .max(2000)
          .describe("The user query to search for."),
      }),
    },
    tools: [searchTool], // [searchTool],
    prompt: `You are a helpful AI assistant that provides comprehensive and accurate answers.

        User Query: {{query}}
        
        Instructions:
        1. For questions that require current information, news, facts, or real-time data, you MUST use the searchWeb tool
        2. Call searchWeb with the user's query as the parameter: searchWeb({query: "user's question"})
        3. After getting search results, synthesize the information into a comprehensive answer
        4. Cite specific sources using [1], [2], etc. notation
        5. Keep the answer clear and well-structured using markdown formatting
        6. Add a "Sources" section at the end listing the URLs of the references used
        
        Answer:
        `,
  });
  return ai.chat(searchPrompt);
}
