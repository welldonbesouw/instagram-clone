import { useEffect, useRef, useState } from "react";
import { loggedIn, posts } from "../db/db";
import { MusicNote } from "../assets/Icons";
import Heart from "../assets/heart.png";
import Comment from "../assets/chat.png"
import Share from "../assets/send.png";
import Archive from "../assets/bookmark-white.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Feeds() {
   const [aspectRatios, setAspectRatios] = useState({});
   const fallRef = useRef([]);

   function handleClick(e, i) {
      gsap.to(fallRef.current, {
         duration: 1.6,
         physics2D: {
            velocity: "random(1000, 1200)",
            angle: "random(260, 280)",
            gravity: 500
         },
         stagger: {
            from: i,
            amount: 0.05
         },
      })
   }
   useGSAP(() => {
      const elements = gsap.utils.toArray(".fall")
      fallRef.current = elements;

      elements.forEach((el, i) => el.addEventListener("pointerup", (e) => handleClick(e, i)))
   }, { dependencies: []})

   useEffect(() => {
      function jumblePosts() {
         posts.sort(() => Math.random() - 0.5);
      }

      jumblePosts();
   }, [loggedIn]);

   function handleImageLoad(id, e) {
      const { naturalWidth, naturalHeight } = e.target;
      const ratio = naturalWidth / naturalHeight;
      setAspectRatios((prev) => ({ ...prev, [id]: ratio }));
   }

   return (
      <div className="mt-1 -z-50">
         {posts.map(post => {
            const ratio = aspectRatios[post.id];
            const isSquareOrLandscape = ratio >= 1;

            return (
               <div className="flex flex-col bg-transparent w-full dark" key={post.id}>
                  {/* ProfilePic & Username above if square/landscape */}
                  {isSquareOrLandscape &&
                     <div className="flex items-center my-2 ms-2 bg-transparent">
                        <img src={post.userSnapshot.profilePic} alt="pp" className="rounded-full w-9 fall" />
                        <div className="flex flex-col">
                           <p className="text-sm font-semibold ms-2 fall">{post.userSnapshot.username}</p>
                           {post.song &&
                              <p className="text-xs mx-2 fall"><MusicNote />{post.song}</p>
                           }
                        </div>
                     </div>
                  }
                  <div className="flex relative w-full">
                     <img onLoad={(e) => handleImageLoad(post.id, e)} src={post.media[0].url} alt="post-image" className="w-full max-h-[520.5px] object-cover fall"/>
                     {/* ProfilePic & Username overlay if portrait */}
                     {ratio < 1 &&
                        <div className="absolute m-1.5 ms-2 flex items-center">
                              <img src={post.userSnapshot.profilePic} alt="user-pic" className="rounded-full w-9 fall" />
                           <div className="flex flex-col">
                              <p className="text-sm font-semibold text-white ms-2 text-shadow-md fall">{post.userSnapshot.username}</p>
                              {post.song &&
                                 <p className="text-xs font-semibold text-white ms-2 text-shadow-md fall"><MusicNote />{post.song}</p>
                              }
                           </div>
                        </div>
                     }
                  </div>
                  <div className="flex justify-between my-2 mx-2">
                     <div className="flex gap-2.5 items-center">
                        <button className="flex gap-1 items-center">
                           <img src={Heart} alt="heart-icon" className="w-6 h-6 mx-1 -mb-0.5 fall" />
                           <p className="font-semibold text-sm fall">{post.likeCount}</p>
                        </button>
                        <button className="flex gap-1 items-center">
                           <img src={Comment} alt="comment-icon" className="w-6 h-6 mx-1 -mb-0.5 fall" />
                           <p className="font-semibold text-sm fall">{post.commentCount}</p>
                        </button>
                        <button className="flex gap-1 items-center">
                           <img src={Share} alt="share-icon" className="w-6 h-6 -mb-1 mx-1 fall" />
                           <p className="font-semibold text-sm fall">{post.shareCount}</p>
                        </button>
                     </div>
                     <button>
                        <img src={Archive} alt="archive-icon" className="w-5 h-5 fall" />
                     </button>
                  </div>
                  <p className="font-semibold ms-3 fall">{post.userSnapshot.username} <span className="font-normal">{post.caption}</span></p>
                  <p className="mx-3 text-sm text-gray-500 mb-5 fall">{post.time} <span className="me-1"></span> · <span className="font-semibold text-black ms-1 fall">See Translation</span></p>
               </div>
            )
         })}
      </div>
   )
}
