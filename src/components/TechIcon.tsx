import type { TechKey } from '../data/content';

/**
 * Exact inline SVG marks for the technology strip, ported from the
 * reference site (no substitutions).
 */
export default function TechIcon({ name }: { name: TechKey }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="py-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5B9BD5" />
              <stop offset="100%" stopColor="#2572B4" />
            </linearGradient>
            <linearGradient id="py-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE566" />
              <stop offset="100%" stopColor="#FDB800" />
            </linearGradient>
          </defs>
          <path fill="url(#py-a)" d="M24.1 4c-2.6 0-5 .3-6.8.8-5.2 1.4-6.1 4.2-6.1 8.4v5.5h12.2v1.8H9.1C4.8 20.5 1 23.4 1 30.3c0 6.9 3.8 8.7 8.1 8.7h5v-4.1c0-4.7 4.1-8.9 8.9-8.9h11.8c3.9 0 7.2-3.2 7.2-7.1v-8.7C42 5.4 38.9 4 24.1 4zm-6.4 3.9a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4z" />
          <path fill="url(#py-b)" d="M23.9 44c2.6 0 5-.3 6.8-.8 5.2-1.4 6.1-4.2 6.1-8.4v-5.5H24.6v-1.8H38.9C43.2 27.5 47 24.6 47 17.7c0-6.9-3.8-8.7-8.1-8.7h-5v4.1c0 4.7-4.1 8.9-8.9 8.9H13.2C9.3 22 6 25.2 6 29.1v8.7C6 42.6 9.1 44 23.9 44zm6.4-3.9a2.2 2.2 0 110-4.4 2.2 2.2 0 010 4.4z" />
        </svg>
      );
    case 'machine-learning':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="ml-clip">
              <circle cx="24" cy="24" r="20" />
            </clipPath>
          </defs>
          <g clipPath="url(#ml-clip)">
            <rect x="4" y="4" width="20" height="40" fill="#FFC400" />
            <rect x="24" y="4" width="20" height="40" fill="#2B6CB0" />
            <g stroke="#8a6d00" strokeWidth="1" fill="#8a6d00">
              <circle cx="12" cy="15" r="1.6" />
              <circle cx="10" cy="25" r="1.6" />
              <circle cx="14" cy="34" r="1.6" />
              <circle cx="19" cy="20" r="1.6" />
              <circle cx="18" cy="30" r="1.6" />
              <line x1="12" y1="15" x2="19" y2="20" />
              <line x1="19" y1="20" x2="18" y2="30" />
              <line x1="10" y1="25" x2="18" y2="30" />
              <line x1="18" y1="30" x2="14" y2="34" />
            </g>
            <g stroke="#fff" strokeWidth="1.3" fill="none" opacity=".85" strokeLinecap="round">
              <line x1="29" y1="13" x2="29" y2="35" />
              <path d="M30 14 C34 16 33 19 36 20" />
              <path d="M29 23 C34 24 33 28 37 28" />
              <path d="M30 33 C33 33 33 36 36 35" />
            </g>
          </g>
          <circle cx="24" cy="24" r="20" fill="none" stroke="#3BA935" strokeWidth="2.5" />
        </svg>
      );
    case 'sql-server':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sql-a" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#63B3ED" />
              <stop offset="100%" stopColor="#2B6CB0" />
            </linearGradient>
          </defs>
          <ellipse cx="24" cy="11" rx="14" ry="5" fill="#4299E1" />
          <path d="M10 11v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8" fill="url(#sql-a)" />
          <ellipse cx="24" cy="19" rx="14" ry="5" fill="#3182CE" />
          <path d="M10 19v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8" fill="url(#sql-a)" opacity="0.8" />
          <ellipse cx="24" cy="27" rx="14" ry="5" fill="#2C5282" />
          <path d="M10 27v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8" fill="#2A4365" />
          <ellipse cx="24" cy="35" rx="14" ry="5" fill="#1E3A5F" />
          <circle cx="34" cy="15" r="2" fill="#68D391" />
          <circle cx="34" cy="23" r="2" fill="#68D391" />
          <circle cx="34" cy="31" r="2" fill="#F6AD55" />
        </svg>
      );
    case 'power-bi':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pbi-a" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FCD116" />
              <stop offset="100%" stopColor="#F0A000" />
            </linearGradient>
          </defs>
          <rect x="6" y="28" width="10" height="16" rx="2" fill="url(#pbi-a)" opacity="0.6" />
          <rect x="19" y="18" width="10" height="26" rx="2" fill="url(#pbi-a)" opacity="0.8" />
          <rect x="32" y="8" width="10" height="36" rx="2" fill="url(#pbi-a)" />
        </svg>
      );
    case 'tableau':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="20" fill="#fff" stroke="#3BA935" strokeWidth="2.5" />
          <rect x="22.5" y="10" width="3" height="28" rx="1" fill="#5A9BD4" />
          <rect x="12" y="22.5" width="24" height="3" rx="1" fill="#E8762C" />
          <rect x="23" y="6" width="2" height="7" rx="1" fill="#5A9BD4" />
          <g fill="#76B7B2">
            <rect x="9.6" y="16" width="2.2" height="7" rx="1" />
            <rect x="7.2" y="18.4" width="7" height="2.2" rx="1" />
          </g>
          <g fill="#9AA0A6">
            <rect x="35.4" y="26" width="2.2" height="7" rx="1" />
            <rect x="33" y="28.4" width="7" height="2.2" rx="1" />
          </g>
          <g fill="#E8762C">
            <rect x="13.2" y="30" width="2" height="6" rx="1" />
            <rect x="11.2" y="32" width="6" height="2" rx="1" />
          </g>
        </svg>
      );
    case 'advanced-excel':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="xl-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#21A366" />
              <stop offset="100%" stopColor="#107C41" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="url(#xl-a)" />
          <path d="M13 13 L19 13 L24 21.5 L29 13 L35 13 L27 24 L35 35 L29 35 L24 26.5 L19 35 L13 35 L21 24 Z" fill="white" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="40" height="40" rx="8" fill="#150458" />
          <rect x="13" y="12" width="4" height="15" rx="2" fill="#FFCA00" />
          <rect x="13" y="30" width="4" height="6" rx="2" fill="#FFCA00" />
          <rect x="22" y="12" width="4" height="24" rx="2" fill="#E70488" />
          <rect x="31" y="12" width="4" height="6" rx="2" fill="#E70488" />
          <rect x="31" y="21" width="4" height="15" rx="2" fill="#fff" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 4 L34 10 L24 16 L14 10 Z" fill="#4D77CF" />
          <path d="M24 32 L34 38 L24 44 L14 38 Z" fill="#4D77CF" />
          <path d="M12 13 L22 19 L12 25 L4 20 Z" fill="#4DABCF" />
          <path d="M36 13 L44 20 L34 25 L24 19 Z" fill="#4DABCF" />
          <path d="M24 18 L33 23.5 L24 29 L15 23.5 Z" fill="#013243" />
        </svg>
      );
    case 'statistics':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="40" height="40" rx="8" fill="#3E8E9E" />
          <path d="M8 35 C17 35 18 13 24 13 C30 13 31 35 40 35" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="8" y1="37" x2="40" y2="37" stroke="#fff" strokeWidth="1.8" opacity=".55" />
        </svg>
      );
    default:
      return null;
  }
}
