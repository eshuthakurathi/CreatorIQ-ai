import { 
  FaYoutube,
  FaInstagram,
  FaTiktok
} from "react-icons/fa";

import { SiYoutubeshorts } from "react-icons/si";


const platforms = [
  {
    name: "YouTube",
    icon: <FaYoutube className="text-red-600 text-lg" />
  },
  {
    name: "Instagram Reels",
    icon: <FaInstagram className="text-pink-500 text-lg" />
  },
  {
    name: "TikTok",
    icon: <FaTiktok className="text-black text-lg" />
  },
  {
    name: "YouTube Shorts",
    icon: <SiYoutubeshorts className="text-red-600 text-lg" />
  },
];

export default function PlatformPills() {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      {platforms.map((platform) => (
        <div
          key={platform.name}
          className="
          flex items-center gap-2
          px-4 py-2
          rounded-lg
          border border-slate-200
          bg-white
          text-sm
          font-medium
          text-slate-900
          shadow-sm
          "
        >
          {platform.icon}
          {platform.name}
        </div>
      ))}
    </div>
  );
}