import * as server from '../entries/pages/(app)/_layout.server.ts.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/(app)/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/(app)/+layout.server.ts";
export const imports = ["_app/immutable/nodes/2.vxt3sOWj.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js","_app/immutable/chunks/each.Qgjy_eZm.js","_app/immutable/chunks/stores.SFzxbU7I.js","_app/immutable/chunks/index.dtI90YDI.js","_app/immutable/chunks/entry.q0BabtWF.js","_app/immutable/chunks/stores.osIJwEgy.js"];
export const stylesheets = ["_app/immutable/assets/2.OUTpuuPV.css","_app/immutable/assets/app.S2VhFslb.css","_app/immutable/assets/app.QSpyjfHy.css"];
export const fonts = [];
