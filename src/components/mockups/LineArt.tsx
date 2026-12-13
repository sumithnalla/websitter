import React from 'react';

export function LineArt({ kind = 'growth' }: { kind?: 'growth' | 'web' | 'search' | 'creative' }) {
  const title = { growth: 'People planning a measured growth strategy', web: 'Website structure and interface sketch', search: 'Search discovery and content planning', creative: 'Creative storyboard and campaign planning' }[kind];
  return <svg role="img" aria-label={title} viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>{title}</title><path d="M55 282h370M78 282V109h324v173" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M105 246l47-44 42 23 53-72 44 32 60-62" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="350" cy="123" r="9" fill="#CCFF00"/>
    <rect x="93" y="296" width="110" height="12" rx="6" fill="currentColor"/><rect x="219" y="296" width="166" height="12" rx="6" fill="currentColor" opacity=".5"/>
    <circle cx="112" cy="65" r="19" fill="currentColor"/><path d="M77 154c0-19 16-35 35-35s35 16 35 35v38H77v-38Z" fill="currentColor"/><path d="m86 191-15 49m67-49 19 49" stroke="currentColor" strokeWidth="12" strokeLinecap="round"/>
    <circle cx="371" cy="72" r="17" fill="currentColor"/><path d="M340 151c0-17 14-31 31-31s31 14 31 31v34h-62v-34Z" fill="currentColor"/><path d="m348 185-12 43m59-43 15 43" stroke="currentColor" strokeWidth="11" strokeLinecap="round"/>
    <path d="M202 60h91M202 78h62" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".45"/>
  </svg>;
}
