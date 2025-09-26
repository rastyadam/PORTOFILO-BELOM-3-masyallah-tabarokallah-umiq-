import { Icon } from "@iconify/react";

export default function SocialLinks() {
  return (
    <div className="flex gap-6 my-6">
      <a
        href="hhttps://www.instagram.com/xuo.one?igsh=dnh4NzZqNTZnaXVi"
        target="_blank"
        rel="noreferrer"
      >
        <Icon
          icon="mdi:instagram"
          className="w-10 h-10 text-pink-500 hover:scale-110 transition-transform"
        />
      </a>

      <a
        href="https://tiktok.com/@username"
        target="_blank"
        rel="noreferrer"
      >
        <Icon
          icon="ic:baseline-tiktok"
          className="w-10 h-10 text-white hover:scale-110 transition-transform"
        />
      </a>

      <a
        href="https://github.com/rastyadam"
        target="_blank"
        rel="noreferrer"
      >
        <Icon
          icon="mdi:github"
          className="w-10 h-10 text-gray-300 hover:text-white hover:scale-110 transition-transform"
        />
      </a>

      <a
        href="https://www.linkedin.com/in/rasty-jatim-ii-bersada-83a19a383/"
        target="_blank"
        rel="noreferrer"
      >
        <Icon
          icon="mdi:linkedin"
          className="w-10 h-10 text-blue-500 hover:scale-110 transition-transform"
        />
      </a>
    </div>
  );
}
