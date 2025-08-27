// import "./globals.css";


// export const metadata = {
//   title: "lam",
//   description: "This A Chatbot that scrape for information"
// }


// const RootLayout =({ children }) => {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   )
// }

// export default RootLayout


// app/layout.js
import "./globals.css";

export const metadata = {
  title: "lam",
  description: "This is a Chatbot that scrapes for information"
}

// The RootLayout component remains a Server Component by default.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
