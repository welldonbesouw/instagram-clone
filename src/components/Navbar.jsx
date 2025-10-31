import House from "../assets/house.png";
import Search from "../assets/search.png";
import Add from "../assets/more.png";
import Media from "../assets/media.png";
import { loggedIn, users } from "../db/db";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Navbar() {
   const fallRef = useRef([]);

   function handleClick(e, i) {
      gsap.to(fallRef.current, {
         duration: 1.6,
         physics2D: {
            velocity: "random(400, 1000)",
            angle: "random(250, 290)",
            gravity: 2000
         },
         stagger: {
            from: i,
            amount: 0.05
         }
      })
   }
   useGSAP(() => {
      const elements = gsap.utils.toArray(".fall")
      fallRef.current = elements;

      elements.forEach((el, i) => el.addEventListener("pointerup", (e) => handleClick(e, i)))
   }, { dependencies: []})

  return (
    <div className="fixed bottom-0 border-t-gray-100 border-t-1 bg-white flex shrink-0 py-3 px-6 gap-4 w-full justify-between items-center flicker">
      <button>
         <img src={House} alt="house-icon" className="w-6 h-6 fall" />
      </button>
      <button>
         <img src={Search} alt="search-icon" className="w-6 h-6 fall" />
      </button>
      <button>
         <img src={Add} alt="add-icon" className="w-6 h-6 fall" />
      </button>
      <button>
         <img src={Media} alt="media-icon" className="w-6 h-6 fall" />
      </button>
      <button>
         <div className="flex flex-col items-center gap-1 -mb-2 fall">
            <img src={users.find(user => user.username === loggedIn).profilePic} alt="profile-icon" className="w-6 h-6 rounded-full" />
            <div className="bg-red-600 w-1 h-1 rounded-full"></div>
         </div>
      </button>
    </div>
  )
}
