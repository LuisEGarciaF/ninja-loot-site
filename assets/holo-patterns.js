// Foil pattern library, ported verbatim from NinjaLooterReport HoloPatterns.lua (branch more-foils-5, 78 patterns)
// (HOLO_PATTERNS / HOLO_STRENGTH). Regenerate from the tag; do not hand-edit.
(() => {
const G = (size, art, info, color) => ({ glare:true, tex:"glare", size, art, info, tint:0, color, hoverOnly:true });
const GOLD = [1.00, 0.80, 0.30]
const HOLO_PATTERNS = [
    { key:"beams", name:"Holo beams", rest:0.35, layers:[
        { tex:"beams", su:0.5, sv:1, tu:0.5, tv:0, art:0.40, info:0.10, tint:0.15 },
        { tex:"scan", tile:64, tu:0, tv:0.5, art:0.14, info:0.04, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"cosmos", name:"Cosmos", rest:0.40, layers:[
        { tex:"cosmos", tile:256, tu:0.3, tv:0.3, art:0.55, info:0.10, tint:0.2 },
        { tex:"beams", su:0.35, sv:1, tu:-0.6, tv:0, art:0.12, info:0.03, tint:0 },
        { tex:"glitter", tile:256, tu:-0.5, tv:-0.5, art:0.35, info:0.08, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"amazing", name:"Amazing rare", rest:0.35, layers:[
        { tex:"diag", su:0.35, sv:0.35, tu:0.6, tv:0.6, art:0.44, info:0.08, tint:0 },
        { tex:"glitter", tile:192, tu:0.5, tv:0.5, art:0.75, info:0.12, tint:0 },
        { tex:"glitter", flip:true, tile:150, tu:-0.6, tv:-0.4, art:0.55, info:0.10, tint:0 },
        G(180, 0.55, 0.12) ] },
    { key:"radiant", name:"Radiant", rest:0.35, layers:[
        { tex:"crisscross", tile:128, tu:0.5, tv:0.5, art:0.50, info:0.10, tint:0.45 },
        { tex:"pastel", su:0.6, sv:0.6, tu:0.4, tv:0.4, art:0.16, info:0.04, tint:0.1 },
        G(190, 0.55, 0.12) ] },
    { key:"gallery", name:"Gallery shimmer", rest:0.30, layers:[
        { tex:"brushed", tile:128, tu:1, tv:0.15, art:0.42, info:0.10, tint:0.2 },
        { tex:"diag", flip:true, su:0.3, sv:0.8, tu:0.6, tv:0.2, art:0.30, info:0.07, tint:0.1 },
        G(170, 0.55, 0.12) ] },
    { key:"vdiag", name:"V diagonal", rest:0.35, layers:[
        { tex:"sunpillar", tile:220, tu:0.1, tv:1.2, art:0.38, info:0.09, tint:0.1 },
        { tex:"diag", flip:true, su:0.8, sv:0.8, tu:-0.2, tv:0.2, art:0.14, info:0.04, tint:0.2 },
        { tex:"noise", tile:128, tu:0.2, tv:0.2, art:0.12, info:0.03, tint:0.3 },
        G(170, 0.50, 0.12) ] },
    { key:"etched", name:"Full-art etch", rest:0.35, layers:[
        { tex:"etched", tile:128, tu:0.3, tv:0.3, art:0.55, info:0.10, tint:0.3 },
        { tex:"sunpillar", tile:320, tu:0.2, tv:0.8, art:0.22, info:0.05, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"vmax", name:"VMax scales", rest:0.35, layers:[
        { tex:"scales", tile:128, tu:0.4, tv:0.4, art:0.50, info:0.10, tint:0.15 },
        { tex:"diag", flip:true, su:0.5, sv:0.5, tu:-0.5, tv:0.5, art:0.18, info:0.05, tint:0.1 },
        G(180, 0.50, 0.12) ] },
    { key:"vstar", name:"VStar pastel", rest:0.40, layers:[
        { tex:"pastel", su:0.5, sv:0.5, tu:0.5, tv:0.5, art:0.75, info:0.10, tint:0 },
        { tex:"scan", tile:64, tu:0, tv:0.3, art:0.18, info:0.03, tint:0 },
        G(190, 0.45, 0.12) ] },
    { key:"rainbow", name:"Rainbow rare", rest:0.40, layers:[
        { tex:"spectrum", su:0.45, sv:0.45, tu:0.55, tv:0.55, art:0.46, info:0.08, tint:0 },
        { tex:"glitter", tile:192, tu:-0.4, tv:-0.4, art:0.85, info:0.11, tint:0 },
        { tex:"glitter", flip:true, tile:256, tu:0.4, tv:-0.3, art:0.55, info:0.08, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"gold", name:"Secret gold", rest:0.40, layers:[
        { tex:"pastel", su:0.4, sv:0.4, tu:0.6, tv:0.6, art:0.50, info:0.08, tint:0, color:GOLD },
        { tex:"glitter", tile:224, tu:-0.5, tv:-0.5, art:0.95, info:0.12, tint:0, color:[1.00, 0.88, 0.50] },
        { tex:"glitter", flip:true, tile:176, tu:0.4, tv:-0.4, art:0.75, info:0.10, tint:0, color:GOLD },
        G(170, 0.55, 0.12, [1.00, 0.90, 0.60]) ] },
    { key:"shiny", name:"Shiny sparkle", rest:0.35, layers:[
        { tex:"shiny", tile:128, tu:0.3, tv:0.3, art:0.75, info:0.12, tint:0.1 },
        { tex:"sunpillar", tile:256, tu:0.2, tv:0.8, art:0.26, info:0.05, tint:0 },
        G(160, 0.55, 0.12) ] },
    { key:"reverse", name:"Reverse sparkle", rest:0.35, layers:[
        { tex:"stars", tile:128, tu:0.4, tv:0.4, art:0.75, info:0.12, tint:0.6 },
        { tex:"stars", flip:true, tile:200, tu:-0.5, tv:0.3, art:0.45, info:0.08, tint:0.3 },
        { tex:"noise", tile:128, tu:0.2, tv:0.2, art:0.22, info:0.05, tint:0.8 },
        G(170, 0.50, 0.12) ] },
    { key:"sunburst", name:"Sunburst", rest:0.35, layers:[
        { tex:"sunburst", su:0.62, sv:0.62, tu:0.3, tv:0.3, art:0.45, info:0.09, tint:0.15 },
        { tex:"glitter", tile:256, tu:0.2, tv:0.2, art:0.25, info:0.06, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"ice", name:"Cracked ice", rest:0.35, layers:[
        { tex:"ice", tile:256, tu:0.25, tv:0.25, art:0.50, info:0.10, tint:0.2 },
        { tex:"ice", flip:true, tile:200, tu:-0.3, tv:0.2, art:0.18, info:0.04, tint:0.1 },
        G(170, 0.55, 0.12) ] },
    { key:"ripple", name:"Water ripple", rest:0.35, layers:[
        { tex:"ripple", tile:128, tu:0.4, tv:0.4, art:0.50, info:0.10, tint:0.2, color:[0.55, 0.85, 1.00] },
        { tex:"ripple", flip:true, tile:176, tu:-0.3, tv:0.3, art:0.25, info:0.06, tint:0.2, color:[0.60, 0.75, 1.00] },
        G(170, 0.50, 0.12) ] },
    { key:"plasma", name:"Plasma swirl", rest:0.35, layers:[
        { tex:"plasma", su:0.55, sv:0.55, tu:0.45, tv:0.45, art:0.36, info:0.08, tint:0.1 },
        { tex:"noise", tile:128, tu:0.2, tv:0.2, art:0.10, info:0.03, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"aurora", name:"Aurora", rest:0.35, layers:[
        { tex:"aurora", tile:220, tu:0.6, tv:0.1, art:0.50, info:0.10, tint:0.1 },
        { tex:"glitter", tile:256, tu:-0.2, tv:-0.2, art:0.25, info:0.06, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"refractor", name:"Refractor", rest:0.35, layers:[
        { tex:"refractor", su:0.6, sv:0.6, tu:0.4, tv:0.4, art:0.42, info:0.09, tint:0.1 },
        { tex:"glitter", tile:256, tu:-0.3, tv:-0.3, art:0.30, info:0.06, tint:0 },
        G(170, 0.55, 0.12) ] },
    { key:"prizm", name:"Prizm", rest:0.35, layers:[
        { tex:"prizm", tile:128, tu:0.4, tv:0.4, art:0.45, info:0.09, tint:0.1 },
        { tex:"diag", su:0.5, sv:0.5, tu:0.5, tv:-0.5, art:0.14, info:0.04, tint:0 },
        G(170, 0.55, 0.12) ] },
    { key:"mosaic", name:"Mosaic", rest:0.35, layers:[
        { tex:"mosaic", tile:128, tu:0.5, tv:0.3, art:0.32, info:0.09, tint:0.15 },
        { tex:"noise", tile:128, tu:0.2, tv:0.2, art:0.10, info:0.03, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"honeycomb", name:"Honeycomb", rest:0.35, layers:[
        { tex:"honeycomb", tile:128, tu:0.4, tv:0.4, art:0.34, info:0.10, tint:0.25 },
        { tex:"spectrum", su:0.5, sv:0.5, tu:-0.5, tv:0.5, art:0.16, info:0.04, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"xfractor", name:"X-fractor", rest:0.35, layers:[
        { tex:"xfractor", tile:128, tu:0.4, tv:0.4, art:0.32, info:0.10, tint:0.15 },
        { tex:"glitter", tile:200, tu:-0.3, tv:-0.3, art:0.25, info:0.05, tint:0 },
        G(170, 0.55, 0.12) ] },
    { key:"confetti", name:"Confetti", rest:0.35, layers:[
        { tex:"confetti", tile:128, tu:0.4, tv:0.4, art:0.70, info:0.11, tint:0 },
        { tex:"confetti", flip:true, tile:176, tu:-0.5, tv:0.3, art:0.45, info:0.08, tint:0.2 },
        { tex:"pastel", su:0.5, sv:0.5, tu:0.5, tv:0.5, art:0.12, info:0.03, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"lightning", name:"Lightning", rest:0.35, layers:[
        { tex:"lightning", tile:128, tu:0.4, tv:0.4, art:0.70, info:0.11, tint:0.1 },
        { tex:"lightning", flip:true, tile:200, tu:-0.5, tv:0.3, art:0.35, info:0.06, tint:0.1 },
        G(160, 0.55, 0.12, [0.80, 0.90, 1.00]) ] },
    { key:"lava", name:"Lava", rest:0.40, layers:[
        { tex:"lava", tile:128, tu:0.3, tv:0.3, art:0.60, info:0.10, tint:0 },
        { tex:"glitter", tile:224, tu:-0.4, tv:-0.4, art:0.35, info:0.06, tint:0, color:[1.00, 0.60, 0.25] },
        G(170, 0.50, 0.12, [1.00, 0.85, 0.60]) ] },
    { key:"frost", name:"Frost", rest:0.35, layers:[
        { tex:"frost", tile:128, tu:0.4, tv:0.4, art:0.70, info:0.11, tint:0.1 },
        { tex:"frost", flip:true, tile:192, tu:-0.4, tv:0.3, art:0.30, info:0.06, tint:0.1 },
        { tex:"ice", tile:256, tu:0.2, tv:0.2, art:0.14, info:0.03, tint:0, color:[0.70, 0.85, 1.00] },
        G(170, 0.55, 0.12, [0.85, 0.95, 1.00]) ] },
    { key:"arcane", name:"Arcane", rest:0.35, layers:[
        { tex:"arcane", tile:128, tu:0.3, tv:0.3, art:0.60, info:0.10, tint:0.2 },
        { tex:"glitter", tile:256, tu:-0.3, tv:-0.3, art:0.30, info:0.06, tint:0, color:[0.75, 0.65, 1.00] },
        G(170, 0.50, 0.12, [0.85, 0.80, 1.00]) ] },
    { key:"fel", name:"Fel", rest:0.40, layers:[
        { tex:"fel", tile:160, tu:0.5, tv:0.3, art:0.55, info:0.10, tint:0.1 },
        { tex:"fel", flip:true, tile:224, tu:-0.4, tv:-0.3, art:0.25, info:0.05, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"constellation", name:"Constellation", rest:0.55, layers:[
        { tex:"constellation", tile:128, tu:0.3, tv:0.3, art:1.00, info:0.11, tint:0.1 },
        { tex:"cosmos", tile:256, tu:-0.2, tv:-0.2, art:0.32, info:0.05, tint:0.1 },
        G(180, 0.50, 0.12) ] },
    { key:"halftone", name:"Halftone", rest:0.35, layers:[
        { tex:"halftone", tile:128, tu:0.4, tv:0.4, art:0.22, info:0.08, tint:0.1 },
        { tex:"noise", tile:128, tu:0.2, tv:0.2, art:0.10, info:0.03, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"chevron", name:"Chevron", rest:0.35, layers:[
        { tex:"chevron", tile:128, tu:0.4, tv:0.2, art:0.22, info:0.07, tint:0.1 },
        G(170, 0.50, 0.12) ] },
    { key:"bubbles", name:"Bubbles", rest:0.35, layers:[
        { tex:"bubbles", tile:128, tu:0.3, tv:0.4, art:0.42, info:0.10, tint:0.1 },
        G(170, 0.50, 0.12) ] },
    { key:"galaxy", name:"Galaxy", rest:0.35, layers:[
        { tex:"galaxy", su:0.85, sv:0.85, tu:0.15, tv:0.15, art:0.70, info:0.10, tint:0.1 },
        { tex:"glitter", tile:256, tu:-0.3, tv:-0.3, art:0.22, info:0.05, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"kaleidoscope", name:"Kaleidoscope", rest:0.35, layers:[
        { tex:"kaleidoscope", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.40, info:0.09, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"circuit", name:"Circuit", rest:0.35, layers:[
        { tex:"circuit", tile:128, tu:0.3, tv:0.3, art:0.28, info:0.09, tint:0.15 },
        G(170, 0.50, 0.12) ] },
    { key:"tartan", name:"Tartan", rest:0.40, layers:[
        { tex:"tartan", tile:128, tu:0.2, tv:0.2, art:0.28, info:0.09, tint:0.1 },
        G(170, 0.50, 0.12) ] },
    { key:"waves", name:"Waves", rest:0.35, layers:[
        { tex:"waves", tile:128, tu:0.5, tv:0.15, art:0.40, info:0.10, tint:0.15 },
        G(170, 0.50, 0.12) ] },
    { key:"embers", name:"Embers", rest:0.40, layers:[
        { tex:"embers", tile:128, tu:0.3, tv:0.5, art:0.55, info:0.10, tint:0 },
        { tex:"glitter", tile:224, tu:-0.4, tv:-0.4, art:0.25, info:0.05, tint:0, color:[1.00, 0.60, 0.25] },
        G(170, 0.50, 0.12, [1.00, 0.85, 0.60]) ] },
    { key:"holy", name:"Holy", rest:0.40, layers:[
        { tex:"holy", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.45, info:0.10, tint:0.15 },
        G(180, 0.55, 0.12, [1.00, 0.95, 0.80]) ] },
    { key:"nature", name:"Nature", rest:0.35, layers:[
        { tex:"nature", tile:128, tu:0.2, tv:0.4, art:0.55, info:0.09, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"shadow", name:"Shadow", rest:0.45, layers:[
        { tex:"shadow", tile:128, tu:0.4, tv:0.2, art:0.30, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.80, 0.70, 1.00]) ] },
    { key:"snowflake", name:"Snowflake", rest:0.35, layers:[
        { tex:"snowflake", tile:128, tu:0.3, tv:0.3, art:0.60, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.85, 0.95, 1.00]) ] },
    { key:"runes", name:"Runes", rest:0.35, layers:[
        { tex:"runes", tile:128, tu:0.3, tv:0.4, art:0.55, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [0.70, 1.00, 0.95]) ] },
    { key:"dragonscale", name:"Dragonscale", rest:0.35, layers:[
        { tex:"dragonscale", tile:128, tu:0.3, tv:0.3, art:0.46, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.85, 1.00, 0.85]) ] },
    { key:"sakura", name:"Sakura", rest:0.35, layers:[
        { tex:"sakura", tile:128, tu:0.3, tv:0.4, art:0.60, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.85, 0.90]) ] },
    { key:"nebula", name:"Nebula", rest:0.35, layers:[
        { tex:"nebula", su:0.55, sv:0.55, tu:0.45, tv:0.45, art:0.38, info:0.09, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"topo", name:"Topo", rest:0.35, layers:[
        { tex:"topo", tile:128, tu:0.3, tv:0.3, art:0.36, info:0.09, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"diamond", name:"Diamond", rest:0.35, layers:[
        { tex:"diamond", tile:128, tu:0.4, tv:0.4, art:0.30, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.85, 0.95, 1.00]) ] },
    { key:"storm", name:"Storm", rest:0.35, layers:[
        { tex:"storm", tile:128, tu:0.2, tv:0.5, art:0.42, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.80, 0.85, 0.95]) ] },
    { key:"blood", name:"Blood", rest:0.40, layers:[
        { tex:"blood", tile:128, tu:0.3, tv:0.5, art:0.55, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.75, 0.70]) ] },
    { key:"void", name:"Void", rest:0.35, layers:[
        { tex:"void", su:0.6, sv:0.6, tu:0.4, tv:0.4, art:0.40, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.80, 0.70, 1.00]) ] },
    { key:"goldleaf", name:"Gold leaf", rest:0.40, layers:[
        { tex:"goldleaf", tile:128, tu:0.3, tv:0.3, art:0.28, info:0.08, tint:0 },
        G(170, 0.55, 0.12, [1.00, 0.90, 0.60]) ] },
    { key:"prism", name:"Prism", rest:0.35, layers:[
        { tex:"prism", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.38, info:0.09, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"sunset", name:"Sunset", rest:0.40, layers:[
        { tex:"sunset", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.40, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [1.00, 0.85, 0.70]) ] },
    { key:"starburst", name:"Starburst", rest:0.40, layers:[
        { tex:"starburst", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.42, info:0.09, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"polka", name:"Polka", rest:0.40, layers:[
        { tex:"polka", tile:128, tu:0.3, tv:0.3, art:0.38, info:0.07, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"lattice", name:"Lattice", rest:0.40, layers:[
        { tex:"lattice", tile:128, tu:0.3, tv:0.3, art:0.32, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.90, 0.95, 1.00]) ] },
    { key:"fireworks", name:"Fireworks", rest:0.40, layers:[
        { tex:"fireworks", tile:128, tu:0.3, tv:0.3, art:0.60, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.90, 0.75]) ] },
    { key:"ocean", name:"Ocean", rest:0.35, layers:[
        { tex:"ocean", tile:128, tu:0.4, tv:0.2, art:0.36, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [0.75, 0.95, 1.00]) ] },
    { key:"pixel", name:"Pixel", rest:0.40, layers:[
        { tex:"pixel", tile:128, tu:0.25, tv:0.25, art:0.28, info:0.03, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"feathers", name:"Feathers", rest:0.40, layers:[
        { tex:"feathers", tile:128, tu:0.3, tv:0.3, art:0.60, info:0.10, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"web", name:"Web", rest:0.40, layers:[
        { tex:"web", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.45, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [0.90, 0.93, 1.00]) ] },
    { key:"crystal", name:"Crystal", rest:0.35, layers:[
        { tex:"crystal", tile:128, tu:0.3, tv:0.3, art:0.34, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.90, 0.80, 1.00]) ] },
    { key:"sandstorm", name:"Sandstorm", rest:0.40, layers:[
        { tex:"sandstorm", tile:128, tu:0.6, tv:0.15, art:0.42, info:0.09, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.88, 0.60]) ] },
    { key:"rainbowarc", name:"Rainbow arc", rest:0.40, layers:[
        { tex:"rainbowarc", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.55, info:0.09, tint:0 },
        G(180, 0.50, 0.12) ] },
    { key:"opal", name:"Opal", rest:0.40, layers:[
        { tex:"opal", tile:128, tu:0.3, tv:0.3, art:0.38, info:0.08, tint:0 },
        G(170, 0.50, 0.12) ] },
    { key:"moonlight", name:"Moonlight", rest:0.40, layers:[
        { tex:"moonlight", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.65, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [0.85, 0.90, 1.00]) ] },
    { key:"thorns", name:"Thorns", rest:0.40, layers:[
        { tex:"thorns", tile:128, tu:0.3, tv:0.3, art:0.40, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.85, 0.95, 0.65]) ] },
    { key:"quicksilver", name:"Quicksilver", rest:0.40, layers:[
        { tex:"quicksilver", tile:128, tu:0.35, tv:0.2, art:0.36, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.90, 0.93, 1.00]) ] },
    { key:"stainedglass", name:"Stained glass", rest:0.40, layers:[
        { tex:"stainedglass", tile:128, tu:0.3, tv:0.3, art:0.28, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.90, 0.75]) ] },
    { key:"comet", name:"Comet", rest:0.40, layers:[
        { tex:"comet", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.50, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [0.80, 0.90, 1.00]) ] },
    { key:"eclipse", name:"Eclipse", rest:0.40, layers:[
        { tex:"eclipse", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.48, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [1.00, 0.90, 0.70]) ] },
    { key:"bamboo", name:"Bamboo", rest:0.40, layers:[
        { tex:"bamboo", tile:128, tu:0.25, tv:0.4, art:0.36, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.80, 0.95, 0.70]) ] },
    { key:"coins", name:"Coins", rest:0.40, layers:[
        { tex:"coins", tile:128, tu:0.3, tv:0.25, art:0.55, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [1.00, 0.88, 0.55]) ] },
    { key:"dewdrops", name:"Dewdrops", rest:0.40, layers:[
        { tex:"dewdrops", tile:128, tu:0.3, tv:0.3, art:0.45, info:0.10, tint:0 },
        G(170, 0.50, 0.12, [0.85, 0.93, 1.00]) ] },
    { key:"argyle", name:"Argyle", rest:0.40, layers:[
        { tex:"argyle", tile:128, tu:0.3, tv:0.3, art:0.34, info:0.08, tint:0 },
        G(170, 0.50, 0.12, [0.95, 0.88, 1.00]) ] },
    { key:"rift", name:"Rift", rest:0.40, layers:[
        { tex:"rift", su:0.9, sv:0.9, tu:0.1, tv:0.1, art:0.38, info:0.09, tint:0 },
        G(180, 0.50, 0.12, [0.95, 0.70, 1.00]) ] },
]
const HOLO_STRENGTH = { common:0.45, uncommon:0.62, rare:0.78, epic:0.90, legendary:1.00 }
window.NLR_HOLO = { HOLO_PATTERNS, HOLO_STRENGTH };
})();
