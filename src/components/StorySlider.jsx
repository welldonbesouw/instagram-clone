import { useEffect, useRef, useState } from 'react'
import { loggedIn, users } from '../db/db'
import instagram from "../assets/instagram.png";
import down from "../assets/down-arrow.png";
import heart from "../assets/heart.png";
import messenger from "../assets/messenger.png"
import gsap from 'gsap';
import Physics2DPlugin from 'gsap/Physics2DPlugin';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(Physics2DPlugin)

export default function StorySlider() {
   const [loading, setLoading] = useState(false);
   const [storyUserList, setStoryUserList] = useState([]);
   const fallRef = useRef([]);

   function handleClick(e, i) {
      gsap.to(fallRef.current, {
         duration: 1.6,
         physics2D: {
            velocity: "random(100, 200)",
            angle: "random(250, 290)",
            gravity: 3000
         },
         stagger: {
            from: i,
            amount: 0.05
         },
      });
   }
   useGSAP(() => {
      const elements = gsap.utils.toArray(".fall");
      fallRef.current = elements;

      elements.forEach((el, i) => el.addEventListener("pointerup", (e) => handleClick(e, i)))
   }, { dependencies: [storyUserList]})

   useEffect(() => {
      function sortList() {
         setLoading(true);
         const userArr = users.filter(user => user.username !== loggedIn);
         const loggedInUser = users.find(user => user.username === loggedIn);

         if(loggedInUser) {
            userArr.unshift({
               ...loggedInUser,
               username: "Your story"
            });
         }

         setStoryUserList(userArr);
         setLoading(false);
      }
      sortList();
   }, [users, loggedIn]);

   if(loading) {
      return <div>Loading...</div>
   }

  return (
    <>
      <div className="flex align-center justify-between ms-2 me-4 my-4">
         <div className="flex items-center">
            <img src={instagram} className="h-10 fall"/>
            <img src={down} alt="down-icon" className="w-3 h-3 fall" />
         </div>
         <div className="flex gap-6">
            <div>
               <img src={heart} className="w-6 fall" />
            </div>
            <div className='relative fall'>
               <img src={messenger} className="w-6" />
               {storyUserList[0]?.unreadMessages &&
                  <div className='bg-red-600 text-white text-center font-semibold rounded-full absolute w-[18px] h-[18px] text-xs -top-1.5 -right-1.5'>
                     {storyUserList[0]?.unreadMessages}
                  </div>
               }
            </div>
         </div>
      </div>
      <div className='flex items-center overflow-auto scrollbar-hide h-28 dark'>
         {storyUserList.map((user) => (
            <div className='relative flex flex-col flex-none w-[72px] mx-4 fall' key={user.id}>
               <img className='rounded-full max-w-full border-[3.2px] border-white' src={`${user.profilePic}`}/>
               <div className='box'></div>
               <span className='text-xs text-center w-full truncate mt-2 fall'>{user.username}</span>
            </div>
         ))}
      </div>
    </>
  )
}
