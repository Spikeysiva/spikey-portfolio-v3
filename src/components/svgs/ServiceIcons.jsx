const base = { fill:'none', stroke:'#111209', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round' };

export function IconPen()    { return <svg viewBox="0 0 24 24" style={base}><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>; }
export function IconLayers() { return <svg viewBox="0 0 24 24" style={base}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>; }
export function IconPlay()   { return <svg viewBox="0 0 24 24" style={base}><polygon points="5 3 19 12 5 21 5 3"/></svg>; }
export function IconMotion() { return <svg viewBox="0 0 24 24" style={base}><circle cx="15" cy="12" r="5"/><path d="M3 9h5M2 12h4M4 15h4"/></svg>; }
export function IconBox()    { return <svg viewBox="0 0 24 24" style={base}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>; }
export function IconGrid()   { return <svg viewBox="0 0 24 24" style={base}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>; }

export const iconMap = { pen: IconPen, layers: IconLayers, play: IconPlay, motion: IconMotion, box: IconBox, grid: IconGrid };
