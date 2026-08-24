import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={metadataBase:new URL("https://atlas-prime-academia.vercel.app"),title:"Atlas Prime Academia | Força para ir além",description:"Treinamento inteligente, estrutura completa e planos flexíveis.",openGraph:{title:"Atlas Prime",description:"Força para ir além.",images:["/gym-og.webp"]},icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
