import { DataAPIClient } from "@datastax/astra-db-ts"
import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";
// import OpenAI from "openai"; // Not used if using GoogleGenerativeAIEmbeddings
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"; // Corrected import for Langchain's Gemini embeddings

import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

import "dotenv/config";
import * as puppeteer from 'puppeteer'; // Import puppeteer for types

// type SimilarityMetric = "dot_product" | "cosine" | "euclidean"

// // Destructure environment variables and ensure they are defined
// const { 
//   ASTRA_DB_NAMESPACE, 
//   ASTRA_DB_COLLECTION, 
//   ASTRA_DB_API_ENDPOINT,
//   ASTRA_DB_APPLICATION_TOKEN, 
//   GEMINI_API_KEY  
// } = process.env;

// // Runtime checks for environment variables
// if (!ASTRA_DB_NAMESPACE || !ASTRA_DB_COLLECTION || !ASTRA_DB_API_ENDPOINT || !ASTRA_DB_APPLICATION_TOKEN || !GEMINI_API_KEY) {
//   throw new Error("Missing required environment variables. Please check your .env file for ASTRA_DB_NAMESPACE, ASTRA_DB_COLLECTION, ASTRA_DB_API_ENDPOINT, ASTRA_DB_APPLICATION_TOKEN, and GEMINI_API_KEY.");
// }

// // Corrected instantiation of the Gemini embeddings model from Langchain
// // Gemini text-embedding-004 model has a dimension of 768.
// const gemini = new GoogleGenerativeAIEmbeddings({ 
//   apiKey: GEMINI_API_KEY,
//   model: "gemini-pro" // Specify the Gemini model to use for embeddings
// });


// const lamData: string[] = [ // Explicitly type lamData as an array of strings
//   "https://lilianweng.github.io/posts/2023-06-23-agent/",
//   "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/",
//   "https://lilianweng.github.io/posts/2023-10-25-adv-rag/"
// ];

// // Initialize the AstraDB client
// // The DataAPIClient constructor expects the application token and the API endpoint.
// const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN, ASTRA_DB_API_ENDPOINT);

// // The 'db' object is the client itself when using DataAPIClient
// const db = client.db(ASTRA_DB_API_ENDPOINT, { namespace: ASTRA_DB_NAMESPACE });


// const splitter = new RecursiveCharacterTextSplitter({
//   chunkSize: 500, // Adjusted chunk size slightly for better compatibility
//   chunkOverlap: 100
// });

// const createCollection = async (similarityMetric: SimilarityMetric = "cosine") => { // Default to cosine, often better for embeddings
//   try {
//     const collections = await db.listCollections();
//     const collectionExists = collections.some(col => col.name === ASTRA_DB_COLLECTION);

//     if (collectionExists) {
//       console.log(`Collection '${ASTRA_DB_COLLECTION}' already exists.`);
//       return; // Exit if collection exists
//     }

//     console.log(`Creating collection '${ASTRA_DB_COLLECTION}'...`);
//     const res = await db.createCollection(ASTRA_DB_COLLECTION, {
//       vector: {
//         dimension: 768, // Changed to 768 for Gemini's text-embedding-004 or gemini-pro embedding
//         metric: similarityMetric
//       }
//     });
//     console.log(`Collection '${ASTRA_DB_COLLECTION}' created:`, res);
//   } catch (error) {
//     console.error("Error creating collection:", error);
//     throw error; // Re-throw to prevent proceeding if collection creation failed
//   }
// };


// const loadSampleData = async () => {
//   try {
//     const collection = await db.collection(ASTRA_DB_COLLECTION);
//     console.log(`Connected to collection '${ASTRA_DB_COLLECTION}'.`);

//     for await (const url of lamData) {
//       console.log(`Scraping and processing URL: ${url}`);
//       const content = await scrapePage(url);
//       const chunks = await splitter.splitText(content);
      
//       for await (const chunk of chunks) { // Corrected typo: chucks to chunks
//         // Correct way to get embeddings using Langchain's GoogleGenerativeAIEmbeddings
//         const embedding = await gemini.embedQuery(chunk);
        
//         // Corrected await syntax and object structure for insertOne
//         const res = await collection.insertOne({
//           $vector: embedding,
//           text: chunk,
//           url: url, // Optionally store the source URL
//           created_at: new Date(), // Add a timestamp
//         });
//         console.log("Inserted chunk:", res.insertedIds); // Log inserted IDs for confirmation
//       }
//     }
//     console.log("All sample data loaded successfully!");
//   } catch (error) {
//     console.error("Error loading sample data:", error);
//   }
// };

// const scrapePage = async (url: string) => {
//   try {
//     const loader = new PuppeteerWebBaseLoader(url, {
//       launchOptions: { // Corrected to launchOptions (plural)
//         headless: true,
//         args: ['--no-sandbox', '--disable-setuid-sandbox'] // Recommended for Puppeteer in some environments
//       },
//       gotoOptions: { // Corrected to gotoOptions (plural)
//         waitUntil: "domcontentloaded" // Corrected value
//       },
//       evaluate: async (page: puppeteer.Page, browser: puppeteer.Browser) => { // Added puppeteer types
//         const result = await page.evaluate(() => document.body.innerHTML);
//         // It's generally better to close the browser outside the evaluate function
//         // if the loader object manages the browser instance across multiple loads.
//         // For a single page scrape, closing here is fine, but typically handled by the loader itself.
//         // await browser.close(); // The loader usually handles closing the browser
//         return result;
//       }
//     });
//     // The load method returns an array of Document objects.
//     const docs = await loader.load();
//     // Extract pageContent and then strip HTML tags
//     const fullContent = docs.map(doc => doc.pageContent).join(" ");
//     return fullContent.replace(/<[^>]*>?/gm, '');
//   } catch (error) {
//     console.error(`Error scraping page ${url}:`, error);
//     return ""; // Return empty string or handle error as appropriate
//   }
// };

// // Main execution flow
// (async () => {
//   try {
//     await createCollection(); // Creates the collection if it doesn't exist
//     await loadSampleData();
//   } catch (error) {
//     console.error("Initialization failed:", error);
//   }
// })();





























