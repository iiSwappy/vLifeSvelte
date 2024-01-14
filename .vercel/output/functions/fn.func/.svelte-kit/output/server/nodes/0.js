

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.f2q95nzN.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js"];
export const stylesheets = ["_app/immutable/assets/app.QSpyjfHy.css"];
export const fonts = [];
