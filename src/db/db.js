export const users = [
   {
      id: 1,
      username: "welldonbesouw",
      displayName: "Welldon Besouw",
      profilePic: "/pp-0.png",
      bio: "",
      unreadMessages: "4",
      counts: {
         posts: 53,
         followers: 648,
         following: 520,
         stories: 2
      }
   },
   {
      id: 2,
      username: "nnpriskila",
      displayName: "Naftaly Nadia Priskila",
      profilePic: "/pp-1.png",
      bio: "",
      unreadMessages: "13",
      counts: {
         posts: 14,
         followers: 923,
         following: 2842,
         stories: 4
      }
   },
   {
      id: 3,
      username: "fikaweenas",
      displayName: "Fika Weenas",
      profilePic: "/pp-2.png",
      bio: "",
      unreadMessages: "3",
      counts: {
         posts: 478,
         followers: 15208,
         following: 783,
         stories: 12
      }
   },
   {
      id: 4,
      username: "getsyouth",
      displayName: "Getsemani Youth",
      profilePic: "/pp-4.png",
      bio: "",
      unreadMessages: "10",
      counts: {
         posts: 23,
         followers: 318,
         following: 127,
         stories: 9
      }
   },
   {
      id: 5,
      username: "brammikhael",
      displayName: "Bram Mikhael Wenur",
      profilePic: "/pp-5.png",
      bio: "",
      unreadMessages: "4",
      counts: {
         posts: 13,
         followers: 589,
         following: 792,
         stories: 3
      }
   },
   {
      id: 6,
      username: "meikerbesouw",
      displayName: "Frank Meiker Besouw",
      profilePic: "/pp-6.png",
      bio: "",
      unreadMessages: "2",
      counts: {
         posts: 83,
         followers: 782,
         following: 831,
         stories: 5
      }
   },
   {
      id: 7,
      username: "ymarchelino",
      displayName: "Yonatan Marchelino Wenur",
      profilePic: "/pp-7.png",
      bio: "",
      unreadMessages: "1",
      counts: {
         posts: 28,
         followers: 538,
         following: 612,
         stories: 0
      }
   },
   {
      id: 8,
      username: "arieewenur",
      displayName: "Arie Johan Wenur",
      profilePic: "/pp-8.png",
      bio: "",
      unreadMessages: "4",
      counts: {
         posts: 48,
         followers: 837,
         following: 901,
         stories: 6
      }
   },
   {
      id: 9,
      username: "mamanyacelinee",
      displayName: "Mamanyaceline",
      profilePic: "/pp-9.png",
      bio: "",
      unreadMessages: "2",
      counts: {
         posts: 81,
         followers: 1686,
         following: 258,
         stories: 10
      }
   },
   {
      id: 10,
      username: "absolutefit.tanjungpriok",
      displayName: "ABSOLUTEFIT - Tanjung Priok",
      profilePic: "/pp-3.png",
      bio: "",
      unreadMessages: 99,
      counts: {
         posts: 591,
         followers: 31628,
         following: 7,
         stories: 29
      }
   },
   {
      id: 11,
      username: "faldygabriel",
      displayName: "Gabriel Alfady",
      profilePic: "/pp-10.png",
      bio: "",
      unreadMessages: 0,
      counts: {
         posts: 591,
         followers: 31628,
         following: 7,
         stories: 29
      }
   },
]

const stories = {
   id: 1,
   userId: 1,
   mediaUrl: "",
   type: "image",
   viewCount: 58,
   viewers: []
}

export const posts = [
   {
      id: 1,
      userId: 1,
      media: [
         { url: "/post-1.jpg" }
      ],
      song: "Dj Triangle · Twerks Harder",
      caption: "Just a random caption, no need to heed.",
      likeCount: 10,
      shareCount: "",
      commentCount: 1,
      userSnapshot: {
         username: "welldonbesouw",
         profilePic: "/pp-0.png"
      },
      time: "1 day ago"
   },
   {
      id: 2,
      userId: 2,
      media: [
         { url: "/post-2.jpg" }
      ],
      song: "nnpriskila · Exciting Day",
      caption: "Beautiful scenery! Wow!",
      likeCount: 89,
      shareCount: "3",
      commentCount: 12,
      userSnapshot: {
         username: "nnpriskila",
         profilePic: "/pp-1.png"
      },
      time: "4 hours ago"
   },
   {
      id: 3,
      userId: 3,
      media: [
         { url: "/post-3.jpg" }
      ],
      song: "Putri Siagian · I Have Decided To Follow Jesus",
      caption: "Through the fire and the flames.",
      likeCount: 241,
      shareCount: "1",
      commentCount: 23,
      userSnapshot: {
         username: "fikaweenas",
         profilePic: "/pp-2.png"
      },
      time: "20 hours ago"
   },
   {
      id: 4,
      userId: 3,
      media: [
         { url: "/post-4.jpg" }
      ],
      song: "HONNE · I'M BLESSED",
      caption: "I'm very blessed to have a God like You. Thank God!",
      likeCount: 109,
      shareCount: "",
      commentCount: 9,
      userSnapshot: {
         username: "fikaweenas",
         profilePic: "/pp-2.png"
      },
      time: "7 hours ago"
   },
   {
      id: 5,
      userId: 5,
      media: [
         { url: "/post-5.jpg" }
      ],
      song: "",
      caption: "With you forever!",
      likeCount: 32,
      shareCount: "",
      commentCount: 2,
      userSnapshot: {
         username: "brammikhael",
         profilePic: "/pp-5.png"
      },
      time: "2 days ago"
   },
   {
      id: 6,
      userId: 6,
      media: [
         { url: "/post-6.jpg" }
      ],
      song: "",
      caption: "Latepost!",
      likeCount: 92,
      shareCount: "",
      commentCount: 2,
      userSnapshot: {
         username: "meikerbesouw",
         profilePic: "/pp-6.png"
      },
      time: "14 hours ago"
   },
   {
      id: 7,
      userId: 7,
      media: [
         { url: "/post-7.jpg" }
      ],
      song: "ymarchelino · Original audio",
      caption: "Japan, I'm coming!",
      likeCount: 287,
      shareCount: "",
      commentCount: 7,
      userSnapshot: {
         username: "ymarchelino",
         profilePic: "/pp-7.png"
      },
      time: "14 minutes ago"
   },
]

const follows = {
   id: 1,
   followerId: [],
   followeeId: []
}

export const loggedIn = "welldonbesouw";
