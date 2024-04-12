import './globals.css'
import { Inter } from 'next/font/google'
import Header from './_components/Header'
import Foot from './_components/Foot'
import Herotext from './_components/Herotext'
import Herocards from './_components/Herocards'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'WildCampersWorld',
  description: 'WildCampersWorld is a niche social network that connects outdoor enthusiasts, fostering a tight-knit community of passionate hikers and campers who share adventures, tips, and a love for the great outdoors.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className='bg-[url("../public/heropic.jpg")] bg-no-repeat bg-cover w-full h-[700px]' style={{borderRadius:"0 0 100px 100px"}}>
          <Header />
          <Herotext />
          <Herocards />
        </div>
        {children}
        <div className='bg-[#F8E2DC] h-[300px] w-[100%]' style={{borderRadius:"100px 100px 0 0"}}>
          <Foot />
        </div>
      </body>
    </html>
  )
}
