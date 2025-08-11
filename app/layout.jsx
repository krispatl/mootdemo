export const metadata = {
  title: "Moot AI — Functional Prototype",
  description: "AI coach demo for moot court: capture transcript, get rubric feedback and suggestions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{margin:0,background:"#070b14",color:"#f2f5fb",fontFamily:"ui-sans-serif, system-ui, Inter, Segoe UI, Roboto, Arial"}}>
        {children}
      </body>
    </html>
  );
}
