import Image from "next/image";
import Link from "next/link";
import "../globals.css"
{/* <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            /> */}
// E76F51

const Header = () => {
    return (
        <header className="containe h-[150px] bg-transparent flex flex-row">
            <div className="w-[70%] h-full flex flex-row items-center">
                <Image
                    src="/logo2.png"
                    alt="Logo"
                    className="w-[150px] h-[150px]"
                    width={150}
                    height={150}
                    priority
                />
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/">Home</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/destin">Destination</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/nearme">Near me</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/event">Events</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/blog">Blog</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/gallery">Gallery</Link>
                <Link className="mr-[10px] hover:text-[#e76f51] text-white" href="/about">About us</Link>
                <Link className="hover:text-[#e76f51] text-white" href="/contact">Contact us</Link>
            </div>
            <div className="w-[30%] h-full flex flex-row items-center justify-end">
                <Link className="mr-[30px] hover:text-[#e76f51] text-white" href="/signup">Sign up</Link>
                <Link className="text-white border border-white text-[15px] h-[45px] w-[120px] flex justify-center items-center bg-transparent hover:bg-[#E76F51] hover:border-[#E76F51] rounded-[50px] transition-all duration-300" href="/signin">Sign in</Link>
                {/* <Link style={{display:"flex"}} className="text-black bg-[#f9f9fb] border-[1px] border-[#999] h-[50px] w-[130px] rounded-[10px] hover:bg-[#164E88] hover:text-white justify-center items-center font-bold transition-all duration-300" href="/signup">Sign up</Link> */}
            </div>
        </header>
    )
}
export default Header;