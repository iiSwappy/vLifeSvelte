import * as server from '../entries/pages/register/_page.server.ts.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/register/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/register/+page.server.ts";
export const imports = ["_app/immutable/nodes/6.18l3pu5d.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js","_app/immutable/chunks/entry.vQhzK-3u.js","_app/immutable/chunks/index.dtI90YDI.js","_app/immutable/chunks/stores.GhQsArSs.js","_app/immutable/chunks/forms.qu0V9LSP.js"];
export const stylesheets = ["_app/immutable/assets/5.y25pogGP.css","_app/immutable/assets/app.S2VhFslb.css"];
export const fonts = [];
