import * as server from '../entries/pages/(app)/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(app)/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/(app)/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.u-GJjepN.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js","_app/immutable/chunks/each.Qgjy_eZm.js","_app/immutable/chunks/stores.GhQsArSs.js","_app/immutable/chunks/index.dtI90YDI.js","_app/immutable/chunks/entry.vQhzK-3u.js"];
export const stylesheets = ["_app/immutable/assets/3.HZY1mnGt.css"];
export const fonts = [];
