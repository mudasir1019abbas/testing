// Stroke icons for the panel sidebars.
const make = (paths) =>
  function PanelIcon({ className = "h-5 w-5" }) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        {paths}
      </svg>
    );
  };

export const IconDashboard = make(<><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>);
export const IconBox = make(<><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>);
export const IconFolder = make(<path d="M3 6.5A1.5 1.5 0 014.5 5h4l2 2.5h9A1.5 1.5 0 0121 9v8.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5z" />);
export const IconPen = make(<><path d="M4 20h4L19 9a2.1 2.1 0 00-3-3L5 17z" /><path d="M14 8l3 3" /></>);
export const IconNews = make(<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8M8 13h8M8 17h5" /></>);
export const IconImage = make(<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-8 8" /></>);
export const IconCog = make(<><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" /></>);
export const IconUsers = make(<><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 4.5a3.2 3.2 0 010 6M18 14.3c1.8.8 3 2.6 3 4.7" /></>);
export const IconInbox = make(<><path d="M3 13l2.5-7.5A1.5 1.5 0 016.9 4.5h10.2a1.5 1.5 0 011.4 1L21 13v5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18z" /><path d="M3 13h5l1 2.5h6l1-2.5h5" /></>);
export const IconExternal = make(<><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></>);
export const IconLogout = make(<><path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4" /><path d="M16 8l4 4-4 4M20 12H9" /></>);
export const IconBell = make(<><path d="M6 17V11a6 6 0 1112 0v6l1.5 2h-15z" /><path d="M10 21a2 2 0 004 0" /></>);
export const IconPlus = make(<path d="M12 5v14M5 12h14" />);
export const IconMegaphone = make(<><path d="M4 10v4h3l8 4V6L7 10z" /><path d="M18 9.5a4 4 0 010 5" /></>);
export const IconStore = make(<><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a3 3 0 006 0 3 3 0 006 0 3 3 0 004 0" /><path d="M10 20v-5h4v5" /></>);
export const IconMenu = make(<path d="M4 6h16M4 12h16M4 18h16" />);
export const IconClose = make(<path d="M6 6l12 12M18 6L6 18" />);
export const IconCheck = make(<path d="M5 13l4 4L19 7" />);
export const IconGlobe = make(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>);
export const IconChevron = make(<path d="M6 9l6 6 6-6" />);
