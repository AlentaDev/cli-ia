export async function searchWeb(client, query, numResults = 5) {
  try {
    const options = {
      maxResults: numResults,
      searchDepth: "advanced",
      includeAnswer: true,
      includeRawContent: false,
      includeImages: false,
    };

    console.log("Query:", query);
    console.log("Options:", JSON.stringify(options));

    const response = await client.search(query, options);

    return response;
  } catch (error) {
    throw new Error("Web search failed: " + error.message);
  }
}
