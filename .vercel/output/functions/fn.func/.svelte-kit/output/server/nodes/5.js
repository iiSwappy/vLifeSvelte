import * as server from '../entries/pages/login/_page.server.ts.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/login/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/login/+page.server.ts";
export const imports = ["_app/immutable/nodes/5.EZQ-K91l.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js","_app/immutable/chunks/entry.DVjUcwdd.js","_app/immutable/chunks/index.dtI90YDI.js","_app/immutable/chunks/stores.qL0R88VR.js","_app/immutable/chunks/forms.BnFOnL1o.js"];
export const stylesheets = ["_app/immutable/assets/5.y25pogGP.css","_app/immutable/assets/app.S2VhFslb.css"];
export const fonts = [];
