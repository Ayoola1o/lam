import { StreamingTextResponse } from 'ai';
import { Ollama } from '@langchain/community/llms/ollama';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  const ollama = new Ollama({
    baseUrl: 'http://localhost:11434', // Your local Ollama instance
    model: 'llama3' // The model you pulled with Ollama
  });

  // Convert incoming messages to a format Ollama understands
  const lastMessage = messages[messages.length - 1];
  
  const stream = await ollama.stream(lastMessage.content);

  // Return a StreamingTextResponse, which can be consumed by the useChat hook
  return new StreamingTextResponse(stream);
}
