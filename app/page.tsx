"use client";

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef } from 'react';

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat', // Your API endpoint
    initialMessages: [
      {
        id: 'init',
        role: 'assistant',
        content: "Hi! I'm your AI assistant powered by Ollama. How can I help you today?"
      }
    ],
  });
  
  const noMessages = messages.length === 0;

  return (
    <main>
      <section>
        {noMessages ? (
          <>
            <p className="">
              This is a chatbot that communicates with you. I'm lam!
            </p>
            <br/>
            {/* <promptSuggestionRow/> */}
          </>
        ) : (
          <>
            {/* Display messages here, for example: */}
            {/* {messages.map((m) => (
              <div key={m.id}>
                <b>{m.role === "user" ? "User: " : "AI: "}</b>
                {m.content}
              </div>
            ))} */}
            {/* <LoadingBubble/> */}
          </>
        )}
        <form onSubmit={handleSubmit}>
          <input
            className="question-box"
            onChange={handleInputChange}
            value={input}
            placeholder="Ask me anything"
          />
          <button type="submit" disabled={isLoading}>
            Submit
          </button>
        </form>
      </section>
    </main>
  );
}
