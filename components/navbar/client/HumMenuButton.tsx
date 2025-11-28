"use client"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { TiThMenu } from "react-icons/ti";
import { ImCross } from "react-icons/im";
import Link from "next/link";


const HumMenuButton = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [drop, setDrop] = useState(false)

    const humButton = () => {
        setIsOpen((prev) => !prev)
    }

    const dropButton = () => {
      setDrop((prev) => !prev)
    }
  return (
    <menu>
      <div>
        <Button onClick={humButton}>
            {
                !isOpen
                 ? 
                <TiThMenu />
                :
                <ImCross />
            }
        </Button>
      </div>
      {
        isOpen && 
        <div className="absolute w-screen right-0">
            <ul className="w-full px-8 mt-2.5">
                <li className="bg-black text-white rounded-2xl text-center py-2 my-3">
                 <Link href={"/news"}>News</Link>
                </li>
                <li >
                 <Button
                 onClick={dropButton}
                 className="bg-black text-white rounded-2xl text-center py-2 my-3 w-full"
                  >Service</Button>
                </li>
                {
                  drop 
                  &&
                  <li className="bg-black text-white rounded-2xl text-center py-2 my-3">
                 <Link href={"/web"}>Web Devolve</Link>
                  </li>
                }
                <li className="bg-black text-white rounded-2xl text-center py-2 my-3">
                 <Link href={"/about"}>About</Link>
                </li>
                <li className="bg-black text-white rounded-2xl text-center py-2 my-3">
                 <Link href={"/contact"}>Contact</Link>
                </li>
                <li className="bg-black text-white rounded-2xl text-center py-2 my-3">
                 <Link href={"/login"}>Login</Link>
                </li>
                
            </ul>
        </div>
      }
    </menu>
  )
}

export default HumMenuButton
