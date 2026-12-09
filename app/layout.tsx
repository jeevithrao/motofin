import type { Metadata } from 'next'; import './style.css';
export const metadata:Metadata={title:'motodoc — Motorcycle finance',description:'Know the cost. Own the ride.',manifest:'/manifest.webmanifest'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
