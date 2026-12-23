import React from 'react';

/**
 * Crisp minimal brand & technology iconography (no oversized icons, consistent stroke & geometry).
 */
export default function TechIcon({ iconKey, size = 22, className = '' }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  };

  switch ((iconKey || '').toLowerCase()) {
    case 'html':
      return (
        <svg {...common}>
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 8H15.5L15 11.5H9.2L9.6 14.5L12 15.2L14.4 14.5L14.6 12.8" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg {...common}>
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 8H15.5L12 11.2H15L14.4 15.2L12 16L9.6 15.2L9.4 13.5" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 10.5V15.5C10 16.6 9.2 17.2 8.2 17.2C7.4 17.2 6.9 16.8 6.6 16.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.5 11.4C16.2 10.8 15.5 10.5 14.7 10.5C13.7 10.5 13 11.1 13 11.9C13 12.8 13.8 13.1 14.9 13.5C16.1 13.9 16.8 14.3 16.8 15.4C16.8 16.5 15.9 17.2 14.6 17.2C13.5 17.2 12.7 16.7 12.3 15.9" stroke="#C8102E" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2" fill="#C8102E" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'expo':
      return (
        <svg {...common}>
          <path d="M4.5 18.5L11.1 6.2C11.5 5.4 12.5 5.4 12.9 6.2L19.5 18.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="15.5" r="1.7" fill="#C8102E" />
        </svg>
      );
    case 'vscode':
      return (
        <svg {...common}>
          <path d="M16.5 3.5L20 5.2V18.8L16.5 20.5L8.2 13.2L5 15.6L3.5 14.6V9.4L5 8.4L8.2 10.8L16.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.5 7.5V16.5" stroke="#C8102E" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 6.5L16.8 9.25V14.75L12 17.5L7.2 14.75V9.25L12 6.5Z" stroke="#C8102E" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'grok':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 17.5L17.5 6.5" stroke="#C8102E" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.5 8.5L15.5 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'aidev':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 12L11 10M9 12L11 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 9V15M12.5 12H17.5" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'coreldraw':
      return (
        <svg {...common}>
          <path d="M12 3.5L16.5 10.5L12 20.5L7.5 10.5L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 3.5V12" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="13" r="1.4" fill="#C8102E" />
        </svg>
      );
    case 'canva':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14.8 9.3C14.1 8.5 13.1 8.1 12 8.1C9.8 8.1 8.2 9.8 8.2 12C8.2 14.2 9.8 15.9 12 15.9C13.2 15.9 14.2 15.4 14.9 14.6" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'capcut':
      return (
        <svg {...common}>
          <path d="M5 7.5L19 16.5M19 7.5L5 16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="2" fill="#C8102E" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.5" fill="#C8102E" />
        </svg>
      );
  }
}
