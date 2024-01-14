import * as server from '../entries/pages/terms/_page.server.ts.js';

export const index = 7;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terms/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terms/+page.server.ts";
export const imports = ["_app/immutable/nodes/7.6UODwy7U.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js"];
export const stylesheets = [];
export const fonts = [];
