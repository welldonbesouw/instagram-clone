import StorySlider from "../components/StorySlider"
import Feeds from "../components/Feeds"
import Navbar from "../components/Navbar"
import Fire from "../assets/fire.jpg"
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Home() {
   const bgRef = useRef([]);
   const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 0.1,
   });

   function handleClick(e, i) {
      tl.to(".flicker", {
         border: 0,
         backgroundColor: "#1e2939",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "white",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "#e5e7eb",
         duration: 0.01,
         ease: "sine.inOut",
         repeat: 50,
         repeatDelay: 0.005,
         yoyo: true
      });
      tl.to(".flicker", {
         backgroundColor: "#1e2939",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "white",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "#e5e7eb",
         duration: 0.01,
         ease: "sine.inOut",
         repeat: 100,
         repeatDelay: 0.005,
         yoyo: true
      });
      tl.to(".flicker", {
         backgroundColor: "#1e2939",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "white",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "#e5e7eb",
         duration: 0.01,
         ease: "sine.inOut",
         repeat: 70,
         repeatDelay: 0.005,
         yoyo: true
      });
      tl.to(".flicker", {
         backgroundColor: "#1e2939",
         duration: 0.1
      });
      tl.to(".flicker", {
         backgroundColor: "white",
         duration: 0.1
      });
   }
   useGSAP(() => {
      const elements = gsap.utils.toArray(".fall")
      bgRef.current = elements;

      elements.forEach((el, i) => el.addEventListener("pointerup", (e) => handleClick(e, i)))
   }, { dependencies: []})

  return (
    <>
      <div className="h-screen flex flex-col pb-10 scrollbar-hide flicker">
         <div className="overflow-y-auto scrollbar-hide">
            <StorySlider />
            <Feeds />
         </div>
         <Navbar />
      </div>
    </>
  )
}
