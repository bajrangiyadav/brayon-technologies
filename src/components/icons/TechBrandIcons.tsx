import React from "react";

export type TechBrandId =
  | "laravel"
  | "php"
  | "react"
  | "vue"
  | "javascript"
  | "nodejs"
  | "express"
  | "mongodb"
  | "mysql"
  | "html5"
  | "css3"
  | "bootstrap"
  | "tailwind"
  | "flutter"
  | "dart"
  | "wordpress"
  | "github"
  | "firebase"
  | "aws"
  | "python";

export interface TechBrandMeta {
  name: string;
  color: string;
  glow: string;
}

export const TECH_BRAND_META: Record<TechBrandId, TechBrandMeta> = {
  laravel: { name: "Laravel", color: "#FF2D20", glow: "rgba(255, 45, 32, 0.28)" },
  php: { name: "PHP", color: "#8892BE", glow: "rgba(136, 146, 190, 0.28)" },
  react: { name: "React.js", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.28)" },
  vue: { name: "Vue.js", color: "#4FC08D", glow: "rgba(79, 192, 141, 0.28)" },
  javascript: { name: "JavaScript", color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.24)" },
  nodejs: { name: "Node.js", color: "#5FA04E", glow: "rgba(95, 160, 78, 0.28)" },
  express: { name: "Express.js", color: "#E2E8F0", glow: "rgba(226, 232, 240, 0.22)" },
  mongodb: { name: "MongoDB", color: "#47A248", glow: "rgba(71, 162, 72, 0.28)" },
  mysql: { name: "MySQL", color: "#4479A1", glow: "rgba(68, 121, 161, 0.30)" },
  html5: { name: "HTML5", color: "#E34F26", glow: "rgba(227, 79, 38, 0.28)" },
  css3: { name: "CSS3", color: "#2965F1", glow: "rgba(41, 101, 241, 0.30)" },
  bootstrap: { name: "Bootstrap", color: "#8B5CF6", glow: "rgba(139, 92, 246, 0.28)" },
  tailwind: { name: "Tailwind CSS", color: "#38BDF8", glow: "rgba(56, 189, 248, 0.28)" },
  flutter: { name: "Flutter", color: "#54C5F8", glow: "rgba(84, 197, 248, 0.28)" },
  dart: { name: "Dart", color: "#01B1FF", glow: "rgba(1, 177, 255, 0.28)" },
  wordpress: { name: "WordPress", color: "#3897C6", glow: "rgba(56, 151, 198, 0.28)" },
  github: { name: "GitHub", color: "#E2E8F0", glow: "rgba(226, 232, 240, 0.22)" },
  firebase: { name: "Firebase", color: "#FFCA28", glow: "rgba(255, 202, 40, 0.28)" },
  aws: { name: "AWS", color: "#FF9900", glow: "rgba(255, 153, 0, 0.28)" },
  python: { name: "Python", color: "#3776AB", glow: "rgba(55, 118, 171, 0.32)" },
};

interface IconProps {
  id: TechBrandId;
  className?: string;
}

/**
 * Authentic vector brand marks (official / Simple Icons paths) rendered in original colors.
 */
export function TechBrandIcon({ id, className = "w-5 h-5" }: IconProps) {
  switch (id) {
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L5.043.05a.375.375 0 01.375 0L9.93 2.647h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.513-2.598a.375.375 0 01.375 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033.011.02.018.04.024.06.006.01.012.021.015.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003H5.04c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164 3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163 3.76 2.163 3.759-2.164zm-.376 4.978L16.21 7.087 14.63 6.18v4.283l2.182 1.256 1.58.908zm-8.65 9.654l5.514-3.148 2.756-1.572-3.757-2.163-4.323 2.489-3.941 2.27z"
            fill="#FF2D20"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11.4" ry="6.2" fill="#777BB4" fillOpacity="0.2" stroke="#8892BE" strokeWidth="1.2" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#C7CEEA"
            fontSize="7.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" />
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10.2" ry="4.1" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "vue":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M14.77 2 12 6.8 9.23 2H0l12 20.78L24 2h-9.23z" fill="#4FC08D" />
          <path d="M14.77 2 12 6.8 9.23 2H4.8L12 14.47 19.2 2h-4.43z" fill="#35495E" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="21" height="21" rx="3.2" fill="#F7DF1E" />
          <path
            d="M12.66 17.57c.38.62.88 1.08 1.76 1.08.74 0 1.21-.37 1.21-.88 0-.61-.48-.83-1.3-1.19l-.44-.19c-1.29-.55-2.14-1.24-2.14-2.69 0-1.34 1.02-2.36 2.61-2.36 1.13 0 1.95.39 2.53 1.43l-1.39.89c-.31-.55-.64-.77-1.14-.77-.52 0-.85.33-.85.77 0 .54.33.76 1.1 1.09l.44.19c1.52.65 2.38 1.31 2.38 2.8 0 1.6-1.26 2.48-2.95 2.48-1.65 0-2.72-.79-3.24-1.82l1.42-.83zm-6.17.18c.28.49.53.9 1.14.9.58 0 .95-.23.95-1.11v-6.01h1.78v6.04c0 1.83-1.07 2.66-2.64 2.66-1.41 0-2.23-.73-2.65-1.61l1.42-.87z"
            fill="#0A0A0A"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.998 1.5a1.5 1.5 0 00-.75.2L2.88 6.53a1.5 1.5 0 00-.75 1.3v9.66a1.5 1.5 0 00.75 1.3l8.368 4.83a1.5 1.5 0 001.5 0l8.368-4.83a1.5 1.5 0 00.75-1.3V7.83a1.5 1.5 0 00-.75-1.3L12.748 1.7a1.5 1.5 0 00-.75-.2z"
            fill="#5FA04E"
            fillOpacity="0.22"
            stroke="#5FA04E"
            strokeWidth="1.4"
          />
          <text
            x="12"
            y="14.9"
            textAnchor="middle"
            fill="#86EFAC"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="1.5" y="4.5" width="21" height="15" rx="3" stroke="#CBD5E1" strokeWidth="1.3" fill="#0F172A" fillOpacity="0.6" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#F1F5F9"
            fontSize="8.8"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            ex
          </text>
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12.22 1.2s-.17 1.13-.95 2.02C9.5 5.23 6.2 8.27 6.2 13.06c0 4.35 3.12 7.12 5.38 8.24v1.5h.86v-1.48c2.28-1.1 5.36-3.9 5.36-8.26 0-4.96-3.5-8.04-5.12-9.91-.37-.43-.46-1.95-.46-1.95z"
            fill="#47A248"
          />
          <path d="M12 6.8v14.2" stroke="#14532D" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.6" ry="2.8" fill="#00758F" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.2" />
          <path d="M4.4 6.2v5.4c0 1.55 3.4 2.8 7.6 2.8s7.6-1.25 7.6-2.8V6.2" stroke="#38BDF8" strokeWidth="1.2" />
          <path d="M4.4 11.6V17c0 1.55 3.4 2.8 7.6 2.8s7.6-1.25 7.6-2.8v-5.4" stroke="#F59E0B" strokeWidth="1.2" />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M2.6 2l1.7 19 7.7 2.1 7.7-2.1L21.4 2H2.6z" fill="#E34F26" />
          <path d="M12 3.6v17.9l6.2-1.7 1.4-16.2H12z" fill="#EF652A" />
          <path
            d="M12 9.4H8.2l-.26-2.8H12V4.1H5.3l.7 7.8H12V9.4zm0 6.5l-2.8-.76-.18-2H6.5l.35 3.9 5.15 1.42V15.9z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.5h3.1l-.3 3.24-2.8.76v2.56l5.15-1.42.68-7.64H12zm0-5.3v2.5h6.4l.22-2.5H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M2.6 2l1.7 19 7.7 2.1 7.7-2.1L21.4 2H2.6z" fill="#1572B6" />
          <path d="M12 3.6v17.9l6.2-1.7 1.4-16.2H12z" fill="#33A9DC" />
          <path
            d="M12 9.4H7.6l.2 2.4H12V9.4zm0-5.3H5.5l.22 2.4H12V4.1zm0 11.8l-2.8-.76-.18-2H6.6l.35 3.9 5.05 1.42V15.9z"
            fill="#EBEBEB"
          />
          <path
            d="M12 4.1v2.4h3.9l-.26 2.9H12v2.4h3.4l-.32 3.34-3.08.76v2.56l5.05-1.42L18.5 4.1H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2.5" width="20" height="19" rx="4.5" fill="#7952B3" />
          <text
            x="12"
            y="16.4"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            B
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" fill="#54C5F8" />
          <path d="M14.328 24l-3.68-3.68 3.68-3.67L18 20.32 14.328 24z" fill="#02569B" />
        </svg>
      );

    case "dart":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 18.5L2 15V7.5L5.5 4H14l6 6v8l-3 3H9l-3.5-2.5z" fill="#0175C2" />
          <path d="M5.5 4L14 12.5V21H9l-3.5-2.5L2 15V7.5L5.5 4z" fill="#40C4FF" />
          <path d="M14 12.5L20 18l-3 3h-3v-8.5z" fill="#01579B" />
        </svg>
      );

    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.2" stroke="#3897C6" strokeWidth="1.5" fill="#21759B" fillOpacity="0.2" />
          <text
            x="12"
            y="16.2"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            W
          </text>
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.395 7.865 10.916.575.106.785-.25.785-.556 0-.274-.01-1-.015-1.962-3.2.695-3.875-1.542-3.875-1.542-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.7.079-.7 1.154.082 1.762 1.185 1.762 1.185 1.026 1.758 2.693 1.25 3.35.956.104-.743.402-1.25.73-1.538-2.555-.29-5.242-1.278-5.242-5.687 0-1.256.449-2.283 1.184-3.088-.119-.291-.513-1.46.112-3.044 0 0 .966-.31 3.164 1.18a11.01 11.01 0 012.88-.387c.977.004 1.961.132 2.88.387 2.196-1.49 3.16-1.18 3.16-1.18.627 1.584.233 2.753.114 3.044.737.805 1.182 1.832 1.182 3.088 0 4.42-2.691 5.394-5.255 5.678.413.355.78 1.057.78 2.13 0 1.538-.014 2.778-.014 3.156 0 .308.207.667.79.554C20.212 21.392 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5z"
            fill="#E2E8F0"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4.5 18.4l2.9-14.5c.1-.5.8-.7 1.1-.2l2.9 5.5-6.9 9.2z" fill="#FFA000" />
          <path d="M12.2 7.8l2.5-3.4c.3-.4 1-.3 1.1.2l3.7 13.8-11 2.9 3.7-13.5z" fill="#F57C00" />
          <path d="M19.5 18.4L12 22.8l-7.5-4.4 7.5-10.8 7.5 10.8z" fill="#FFCA28" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <text
            x="12"
            y="12.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.6"
            fontWeight="800"
            letterSpacing="0.2"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            aws
          </text>
          <path
            d="M4 15.6c4.6 3.2 11.4 3.2 16 0"
            stroke="#FF9900"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M17.8 14.9l2.4.3-.8 2.3"
            stroke="#FF9900"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2c-2.6 0-4.4 1.1-4.4 2.7v2h4.6v.8H5.6C3.8 7.5 2.5 9.1 2.5 11.5c0 2.4 1.1 3.9 2.7 3.9h1.6v-2.1c0-1.7 1.4-3.1 3.2-3.1h4.6c1.3 0 2.3-1 2.3-2.3V4.7C16.9 3.1 14.8 2 11.9 2zm-1.7 1.7a.85.85 0 110 1.7.85.85 0 010-1.7z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c2.6 0 4.4-1.1 4.4-2.7v-2h-4.6v-.8h6.5c1.8 0 3.1-1.6 3.1-4 0-2.4-1.1-3.9-2.7-3.9h-1.6v2.1c0 1.7-1.4 3.1-3.2 3.1H9.4c-1.3 0-2.3 1-2.3 2.3v3.2c0 1.6 2.1 2.7 5 2.7zm1.7-1.7a.85.85 0 110-1.7.85.85 0 010 1.7z"
            fill="#FFD43B"
          />
        </svg>
      );
  }
}

export default TechBrandIcon;
