import * as server from '../entries/pages/(app)/inventory/_page.server.ts.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(app)/inventory/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/(app)/inventory/+page.server.ts";
export const imports = ["_app/immutable/nodes/4.n3GJ15XQ.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js","_app/immutable/chunks/index.dtI90YDI.js"];
export const stylesheets = [];
export const fonts = [];
