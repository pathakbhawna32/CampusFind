const norm=s=>String(s).toLowerCase().trim();
export function score(a,b){return (norm(a.name)===norm(b.name)?40:0)+(norm(a.category)===norm(b.category)?25:0)+(norm(a.location)===norm(b.location)?20:0)+(Math.abs(new Date(a.date)-new Date(b.date))<=7*86400000?15:0)}
