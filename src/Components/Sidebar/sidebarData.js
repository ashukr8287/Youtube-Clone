import {
  AiFillHome,
  AiOutlineShopping,
  AiOutlineSetting,
} from "react-icons/ai";
import { MdSubscriptions, MdHistory, MdPlaylistPlay, MdOutlineLiveTv, MdOutlineSlowMotionVideo } from "react-icons/md";
import { FaYoutube, FaMusic, FaFilm, FaGamepad, FaRegNewspaper, FaTshirt } from "react-icons/fa";
import { IoMdDownload, IoMdHelpCircle } from "react-icons/io";
import { BsCollectionPlay, BsFlag } from "react-icons/bs";
import { BiLike, BiTimeFive, BiPodcast } from "react-icons/bi";
import { RiFeedbackLine } from "react-icons/ri";

export const sidebarSections = [
  {
    sectionName: "",
    items: [
      { name: "Home", icon: AiFillHome },
      { name: "Shorts", icon: MdOutlineSlowMotionVideo }, // replaced FaShorts
      { name: "Subscriptions", icon: MdSubscriptions },
      { name: "You", icon: BsCollectionPlay },
    ],
  },
  {
    sectionName: "",
    items: [
      { name: "History", icon: MdHistory },
      { name: "Playlists", icon: MdPlaylistPlay },
      { name: "Your videos", icon: BsCollectionPlay },
      { name: "Your courses", icon: MdOutlineLiveTv },
      { name: "Watch Later", icon: BiTimeFive },
      { name: "Liked videos", icon: BiLike },
      { name: "Downloads", icon: IoMdDownload },
      { name: "Subscriptions", icon: MdSubscriptions },
    ],
  },
  {
    sectionName: "Explore",
    items: [
      { name: "Shopping", icon: AiOutlineShopping },
      { name: "Music", icon: FaMusic },
      { name: "Films", icon: FaFilm },
      { name: "Live", icon: MdOutlineLiveTv },
      { name: "Gaming", icon: FaGamepad },
      { name: "News", icon: FaRegNewspaper },
      { name: "Sport", icon: FaGamepad },
      { name: "Courses", icon: MdOutlineLiveTv },
      { name: "Fashion & beauty", icon: FaTshirt },
      { name: "Podcasts", icon: BiPodcast },
    ],
  },
  {
    sectionName: "More from YouTube",
    items: [
      { name: "YouTube Premium", icon: FaYoutube },
      { name: "YouTube Studio", icon: FaYoutube },
      { name: "YouTube Music", icon: FaMusic },
      { name: "YouTube Kids", icon: FaYoutube },
    ],
  },
  {
    sectionName: "",
    items: [
      { name: "Settings", icon: AiOutlineSetting },
      { name: "Report history", icon: BsFlag },
      { name: "Help", icon: IoMdHelpCircle },
      { name: "Send feedback", icon: RiFeedbackLine },
    ],
  },
];



