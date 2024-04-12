import "../globals.css"
import Image from "next/image"
import Link from "next/link"
{/* <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            /> */}
const Foot = () => {
    return (
        <footer className="containe">
            <div className="flex flex-row h-[260px] w-full">
                <div className="w-[50%] h-full flex flex-col">
                    <div className="h-[180px] flex flex-col justify-center">
                        <h1 className="font-semibold text-[15px] pb-[10px]">WildCampersWorld is everywhere you want to camp</h1>
                        <p className="text-[12px] max-w-[450px]">Discover unique experience on ranches, natural preserves, farms, vineyards, and public campgrounds across the U.S. Book tent camping, treehouses, cabins, yurts, primitive backcountry sites, car camping, airstreams, tiny houses, RV camping, glamping tents, and more.</p>
                    </div>
                    <div className="h-[80px]">
                        <div className="h-[40px] font-semibold">
                            <h1>Download Our App</h1>
                        </div>
                        <div className="flex">
                            <Link href="https://www.apple.com">
                                <Image
                                    src="/appstore.png"
                                    alt="appstore Logo"
                                    className="w-[100px] h-[28px]"
                                    width={100}
                                    height={28}
                                />
                            </Link>
                            <Link href="https://play.store.com" className="ml-[10px]">
                                <Image
                                    src="/googleplay.png"
                                    alt="playStore Logo"
                                    className="w-[100px] h-[28px]"
                                    width={100}
                                    height={28}
                                />
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="w-[50%] h-full flex flex-row">
                    <div className="flex flex-col pt-[38px] h-[260px] w-[33.3333%]">
                        <div className="">
                            <h1 className="font-semibold">Get to know Us</h1>
                        </div>
                        <div className="flex flex-col text-[12px] mt-[8px]">
                            <Link className="max-w-[60px] hover:text-[#E76F51]" href="#">About Us</Link>
                            <Link className="max-w-[180px] hover:text-[#E76F51]" href="#">Rules & Reservation Policies</Link>
                            <Link className="max-w-[90px] hover:text-[#E76F51]" href="#">Accessability</Link>
                            <Link className="max-w-[90px] hover:text-[#E76F51]" href="#">Media Center</Link>
                        </div>
                    </div>
                    <div className="flex flex-col pt-[38px] h-[260px] w-[33.3333%]">
                        <div className="">
                            <h1 className="font-semibold">Plan with Us</h1>
                        </div>
                        <div className="flex flex-col text-[12px] mt-[8px]">
                            <Link className="max-w-[120px] hover:text-[#E76F51]" href="#">Find Trip Inspiration</Link>
                            <Link className="max-w-[70px] hover:text-[#E76F51]" href="#">Build a Trip</Link>
                            <Link className="max-w-[70px] hover:text-[#E76F51]" href="#">Buy a Pass</Link>
                            <Link className="max-w-[100px] hover:text-[#E76F51]" href="#">Enter a Lottery</Link>
                        </div>
                    </div>
                    <div className="flex flex-col pt-[38px] h-[260px] w-[33.3333%]">
                        <div className="">
                            <h1 className="font-semibold text-[15px]">Let Us help You</h1>
                        </div>
                        <div className="flex flex-col text-[12px] mt-[8px]">
                            <Link className="max-w-[80px] hover:text-[#E76F51]" href="#">Your Account</Link>
                            <Link className="max-w-[110px] hover:text-[#E76F51]" href="#">Your Reservations</Link>
                            <Link className="max-w-[80px] hover:text-[#E76F51]" href="#">Contact Us</Link>
                            <Link className="max-w-[80px] hover:text-[#E76F51]" href="#">Help Center</Link>
                            <Link className="max-w-[110px] hover:text-[#E76F51]" href="#">Submit Feedback</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-[40px] w-full">
                <p className='h-full text-center text-[10px]'>COPYRIGHT &copy; 2023 WildCampersWorld. ALL RIGHTS RESERVED.<br/><Link href='/terms' className='hover:text-[#E76F51]'>TERMS and PRIVACY POLICY</Link></p>
            </div>
        </footer>
    )
}
export default Foot;