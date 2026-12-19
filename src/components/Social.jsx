import React from "react";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

export default function Social() {
  return (
    <div className="flex gap-6 sm:gap-6 text-[#162232]">
      <a
        href="https://instagram.com/boburdv"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <RiInstagramFill className="text-[22px] sm:text-[24px]" />
      </a>
      <a
        href="https://github.com/boburdv"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <FaGithub className="text-[22px] sm:text-[24px]" />
      </a>
      <a
        href="https://linkedin.com/in/boburdv"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin className="text-[22px] sm:text-[24px]" />
      </a>
      <a
        href="https://t.me/boburdv"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
      >
        <FaTelegram className="text-[22px] sm:text-[24px]" />
      </a>
    </div>
  );
}
