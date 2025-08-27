// "use Client";

// import Image from "next/image"
// import lamLogo from "./assets/favicon.ico";

// import { useChat } from "ai/react";
// import { message } from "ai"


// const Home = () => {
//   const {input ,isLoading, messages, append, handleInputChange, handleSubmit} = useChat()
  
//   const noMessages = true 

//   return (
//     <main>
//       <Image src={lamLogo} width="250" alt="Logo"/>
//       <section className={noMessages ? "" : "populate"}>
//           {noMessages ? (
//             <>
//               <p className ="">
//                 This is a chatbot that commuicate with you i'm lam!
//               </p>
//               <br/>
//               {/* <promptSuggestionRow/> */}
//             </>
//           ):(
//             <>
//               {/* <LoadingBubble/> */}
              
//             </>
//           )}
//       </section>
//       <form onSubmit={handleSbmit}>
//               <input className="question-box" onChange={handInputChange} value={input} placeholder="Ask me anything"/>
//               <input type="submit"/>
//           </form>
//     </main>
//   )
// }

// export default Home
// app/page.js
// Mark this file as a Client Component to use hooks like useChat().
"use client";

import Image from "next/image";
import lamLogo from "./Screenshot 2025-08-07 121838.png";
import { useChat } from "ai/react";

// The Home component can now use the useChat hook.
export default function Home() {
  const { input, isLoading, messages, append, handleInputChange, handleSubmit } = useChat();
  
  const noMessages = messages.length === 0;

  return (
    <main>
      <Image src={lamLogo} width={250} alt="Logo"/>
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
