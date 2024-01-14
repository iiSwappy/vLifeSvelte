export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["css/images/average.png","css/images/breaking-news.png","css/images/database.png","css/images/discord.png","css/images/favicon-180x180.png","css/images/favicon-192x192.png","css/images/favicon-512x512.png","css/images/favicon.ico","css/images/favicon.png","css/images/google.png","css/images/group.png","css/images/instagram.png","css/images/login_bg.jpg","css/images/logo.png","css/images/profile-cover.png","css/images/queue.png","css/images/sad.png","css/images/team.png","css/images/tiktok.png","css/images/user.png","css/images/youtube.png","css/input.css","css/loading.css","css/sounds/notification.mp3","de.svg","es.svg","favicon.ico","favicon.png","fr.svg","gb.svg","images/average.png","images/breaking-news.png","images/database.png","images/discord.png","images/favicon-180x180.png","images/favicon-192x192.png","images/favicon-512x512.png","images/favicon.ico","images/favicon.png","images/google.png","images/group.png","images/instagram.png","images/login_bg.jpg","images/logo.png","images/profile-cover.png","images/queue.png","images/sad.png","images/team.png","images/tiktok.png","images/user.png","images/youtube.png","it.svg","notification.mp3","pl.svg","ro.svg","sounds/notification.mp3","us.svg"]),
	mimeTypes: {".png":"image/png",".jpg":"image/jpeg",".css":"text/css",".mp3":"audio/mpeg",".svg":"image/svg+xml"},
	_: {
		client: {"start":"_app/immutable/entry/start.WCmvD-PJ.js","app":"_app/immutable/entry/app.31hh7Hcr.js","imports":["_app/immutable/entry/start.WCmvD-PJ.js","_app/immutable/chunks/entry.DVjUcwdd.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.dtI90YDI.js","_app/immutable/entry/app.31hh7Hcr.js","_app/immutable/chunks/scheduler.JQ17Jf__.js","_app/immutable/chunks/index.lQ6X1jhy.js"],"stylesheets":[],"fonts":[],"uses_env_dynamic_public":false},
		nodes: [
			__memo(() => import('../output/server/nodes/0.js')),
			__memo(() => import('../output/server/nodes/1.js')),
			__memo(() => import('../output/server/nodes/2.js')),
			__memo(() => import('../output/server/nodes/3.js')),
			__memo(() => import('../output/server/nodes/4.js')),
			__memo(() => import('../output/server/nodes/5.js')),
			__memo(() => import('../output/server/nodes/6.js')),
			__memo(() => import('../output/server/nodes/7.js'))
		],
		routes: [
			{
				id: "/(app)",
				pattern: /^\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/api/logout",
				pattern: /^\/api\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('../output/server/entries/endpoints/api/logout/_server.ts.js'))
			},
			{
				id: "/(app)/inventory",
				pattern: /^\/inventory\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/register",
				pattern: /^\/register\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/terms",
				pattern: /^\/terms\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			}
		],
		matchers: async () => {
			
			return {  };
		}
	}
}
})();
