/**
 * Inner SVG markup for each named icon. Rendered inside a
 * viewBox="0 0 24 24" root with stroke="currentColor".
 * Outline style, single consistent stroke weight.
 */
export const ICON_PATHS: Record<string, string> = {
  // --- Services ---
  'search-users': `<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.2a3.2 3.2 0 0 1 0 6"/><path d="M17.5 13.5a5.5 5.5 0 0 1 3 4.5"/>`,
  'globe-team': `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 2.6 15.3 0 18"/><path d="M12 3c-2.6 2.7-2.6 15.3 0 18"/>`,
  headset: `<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4" height="7" rx="1.5"/><rect x="17.5" y="13" width="4" height="7" rx="1.5"/><path d="M20 20a4 4 0 0 1-4 3h-2"/>`,
  dashboard: `<rect x="3" y="3" width="8" height="9" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/>`,
  layers: `<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>`,
  'trend-up': `<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>`,
  compass: `<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3 5.3-2.2Z"/>`,

  // --- Differentiators / values ---
  'team-managed': `<circle cx="12" cy="7" r="3"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>`,
  control: `<path d="M4 6h9"/><path d="M17 6h3"/><circle cx="15" cy="6" r="2"/><path d="M4 12h3"/><path d="M11 12h9"/><circle cx="9" cy="12" r="2"/><path d="M4 18h7"/><path d="M15 18h5"/><circle cx="13" cy="18" r="2"/>`,
  'clock-fast': `<circle cx="12" cy="13" r="8"/><path d="M12 9.5v3.5l2.4 1.4"/><path d="M5.2 3.4 2.7 5.9"/><path d="M18.8 3.4l2.5 2.5"/>`,
  handshake: `<path d="m11 16 1.6 1.6a1.4 1.4 0 0 0 2-2"/><path d="M14.6 17.6 17 15.2a1.9 1.9 0 0 0 0-2.7l-3.2-3.2-1.7 1.3a1.9 1.9 0 0 1-2.3 0L8 9.4"/><path d="m3.5 10 3-3 4.5 3.4"/><path d="m20.5 10-3-3-2 1.4"/>`,
  target: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3"/>`,
  chat: `<path d="M20 15a2 2 0 0 1-2 2H8l-4 3V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z"/><path d="M8 9.5h8M8 12.5h5"/>`,
  shield: `<path d="M12 3 5 6v5c0 4.5 3 7.6 7 9 4-1.4 7-4.5 7-9V6l-7-3Z"/>`,
  'shield-check': `<path d="M12 3 5 6v5c0 4.5 3 7.6 7 9 4-1.4 7-4.5 7-9V6l-7-3Z"/><path d="m9 11.5 2.2 2.2 4-4"/>`,
  users: `<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.2a3.2 3.2 0 0 1 0 6"/><path d="M17.5 13.5a5.5 5.5 0 0 1 3 4.5"/>`,
  refresh: `<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16"/><path d="M4 20v-4h4"/>`,

  // --- Why offshore / why india ---
  coins: `<ellipse cx="8.5" cy="7" rx="5.5" ry="3"/><path d="M3 7v4.5c0 1.6 2.5 3 5.5 3"/><path d="M3 11.5V16c0 1.6 2.5 3 5.5 3"/><circle cx="16" cy="15" r="5"/>`,
  'scale-up': `<path d="M4 20V11"/><path d="M10 20V5"/><path d="M16 20v-7"/><path d="M22 20V8"/>`,
  focus: `<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8"/><path d="M20 8V5.5A1.5 1.5 0 0 0 18.5 4H16"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20H8"/><path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16"/><circle cx="12" cy="12" r="3"/>`,
  'grad-cap': `<path d="m12 4 10 5-10 5L2 9l10-5Z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v5"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/>`,
  clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.5 2"/>`,

  // --- Industries ---
  cart: `<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2l2.3 12.1a1.5 1.5 0 0 0 1.5 1.2h9a1.5 1.5 0 0 0 1.5-1.2L20.5 7.5H6"/>`,
  calculator: `<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6.5h8"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h4"/>`,
  building: `<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01"/><path d="M10 21v-3h4v3"/>`,
  scale: `<path d="M12 3.5v17.5"/><path d="M7.5 21h9"/><path d="M4 7h16l-4 .5-4-1-4 1L4 7Z"/><path d="m4 7-2.2 4.5a3 3 0 0 0 4.4 0L4 7Z"/><path d="m20 7-2.2 4.5a3 3 0 0 0 4.4 0L20 7Z"/>`,
  health: `<path d="M12 21s-7-4.5-9.2-9A5 5 0 0 1 12 6.2 5 5 0 0 1 21.2 12c-2.2 4.5-9.2 9-9.2 9Z"/><path d="M7.5 12h2.5l1-2 2 4 1-2h2.5"/>`,
  rocket: `<path d="M5 15c-1.6 1.6-2 5-2 5s3.4-.4 5-2"/><path d="M9.5 13.5a13 13 0 0 1 8-9c1.4 0 2 .6 2 2a13 13 0 0 1-9 8"/><path d="m9 12.5 2.5 2.5"/><circle cx="14.7" cy="9.3" r="1.3"/>`,
  megaphone: `<path d="M3 11v2a1 1 0 0 0 1 1h2l7 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M13 6.2v11.6"/><path d="M17 9.2a3 3 0 0 1 0 5.6"/>`,

  // --- UI / chrome ---
  'arrow-right': `<path d="M4 12h15"/><path d="m13 6 7 6-7 6"/>`,
  'arrow-up': `<path d="M12 20V5"/><path d="m6 11 6-6 6 6"/>`,
  'arrow-up-right': `<path d="M7 17 17 7"/><path d="M8 7h9v9"/>`,
  check: `<path d="m5 12 4.5 4.5L19 7"/>`,
  'check-circle': `<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9.5"/>`,
  close: `<path d="M6 6l12 12M18 6 6 18"/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
  phone: `<path d="M5 4h3.5l1.5 4.5-2 1.2a9 9 0 0 0 4.3 4.3l1.2-2 4.5 1.5V17a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7.5 8 5.5 8-5.5"/>`,
  'map-pin': `<path d="M12 21s-6.5-5-6.5-10a6.5 6.5 0 0 1 13 0c0 5-6.5 10-6.5 10Z"/><circle cx="12" cy="11" r="2.4"/>`,
  'chevron-down': `<path d="m6 9 6 6 6-6"/>`,
  plus: `<path d="M12 5v14M5 12h14"/>`,
  minus: `<path d="M5 12h14"/>`,
  lock: `<rect x="4.5" y="10" width="15" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>`,
  doc: `<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="m9 14 2 2 3-3"/>`,
  bolt: `<path d="M13 3 5 13h5l-1 8 8-10h-5l1-8Z"/>`,
  sparkle: `<path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21"/><path d="m6 6 2.3 2.3M15.7 15.7 18 18M18 6l-2.3 2.3M8.3 15.7 6 18"/>`,

  // --- Filled marks ---
  star: `<path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3Z" fill="currentColor" stroke="none"/>`,
  quote: `<path d="M9 7c-2.5 0-4 2-4 4.5V17h5.2v-5.2H7.2C7.2 10 8 9.2 9.4 9.2V7Z" fill="currentColor" stroke="none"/><path d="M19 7c-2.5 0-4 2-4 4.5V17h5.2v-5.2h-3C17.2 10 18 9.2 19.4 9.2V7Z" fill="currentColor" stroke="none"/>`,
  play: `<path d="M8 5v14l11-7-11-7Z" fill="currentColor" stroke="none"/>`,

  // --- Social ---
  linkedin: `<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.2 10.5V17"/><circle cx="7.2" cy="7" r="1.15" fill="currentColor" stroke="none"/><path d="M11 17v-3.7a2.4 2.4 0 0 1 4.8 0V17"/><path d="M11 17v-6.5"/>`,
  x: `<path d="M3 3h4.6l4 5.7L16.4 3H21l-6.7 8.8L21 21h-4.6l-4.3-6L6.6 21H2l7-9.2L3 3Z" fill="currentColor" stroke="none"/>`,
  instagram: `<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.15" fill="currentColor" stroke="none"/>`,
  facebook: `<path d="M14 8.5V7c0-1 .5-1.6 1.6-1.6H17V2.6h-2.6C11.7 2.6 11 4.6 11 6.6v1.9H8.5V12H11v9.4h3V12h2.3l.7-3.5H14Z" fill="currentColor" stroke="none"/>`,
  whatsapp: `<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M8.6 8.2c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.4 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3s-1.2-.6-1.4-.7c-.2 0-.3-.1-.5.1l-.7.9c-.1.1-.3.1-.5 0-.3-.1-1.1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4c.1-.2.1-.3.2-.5 0-.2 0-.3 0-.4-.1-.2-.5-1.5-.7-2-.2-.4-.4-.4-.5-.4Z" fill="currentColor" stroke="none"/>`,
};
