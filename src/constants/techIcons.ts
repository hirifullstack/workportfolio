import type { IconType } from "react-icons";

import {
  SiPhp,
  SiMysql,
  SiLaravel,
  SiWordpress,
  SiJoomla,
  SiShopify,
  SiReact,
  SiTailwindcss,
  SiGitlab,
  SiDocker,
  SiLinux,
  SiUbuntu, 
  SiFigma,
} from "react-icons/si";

export const techStack: {
  name: string;
  icon: IconType;
  color: string;
}[] = [
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B" },
  { name: "Joomla", icon: SiJoomla, color: "#5091CD" },
  { name: "Shopify", icon: SiShopify, color: "#7AB55C" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "GitLab", icon: SiGitlab, color: "#FC6D26" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
  { name: "Ubuntu", icon: SiUbuntu, color: "#E95420" }, 
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];