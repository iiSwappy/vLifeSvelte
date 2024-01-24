import { jwtDecode } from 'jwt-decode';
import {useApi } from 'stores';
import { redirect } from '@sveltejs/kit';

export const load = (async ({ cookies }) => {
	const authCookie = cookies.get('authToken') as string;
	let userData: App.UserType | null = null;
    let cacheData: App.UserType[] | null = null;
    let usersData: App.UserType[] | null = null;
	let platformData: App.PlatformUserType[] | null = null;
	const staffMembersData: App.FivemUser[] = [];
    let loggedIn: boolean = false;
	try {
		if (!authCookie) {
            console.log('No auth cookie, redirecting...');
            throw redirect(302, '/login');
			return
        }
		const data = jwtDecode(authCookie) as App.CookieType;
		const user = await useApi(authCookie).api({
			method: 'get',
			url: `/GetUserById/${data.userid}`
		})
		const dataCached = await useApi(authCookie).api({
			method: 'get',
			url: '/GetCacheData'
		})
		const users = await useApi(authCookie)
		.api({
			method: 'get',
			url: '/GetAllUsers'
		})
		const platformUsers = await useApi(authCookie).api({method:'get',url: '/GetPlatformUsers'})
		if (user.data) {
			try {
				user.data.badges = JSON.parse(user.data.badges);
				for (let i = 0; i < user.data.badges.length; i++) {
					const element = user.data.badges[i];
					if (element.totalTime / 3600 < 30) {
						user.data.badges.push({ name: 'New', img: 'https://i.imgur.com/nr4A6Mb.png' });
					}
				}
			} catch (error) {
				// return false;
			}
			const details: App.UserType = {
				email: data.email,
				role: data.role,
				settings: data.settings,
				lastlogin: user.data.lastlogin,
				badges: user.data.badges,
				stats: data.stats,
				...user.data
			};
			userData = details;
			loggedIn = true;
		}
		if (platformUsers.data) {
			platformData = platformUsers.data;
			for (let i = 0; i < platformUsers.data.length; i++) {
				const element = platformUsers.data[i];
				if (element.role === 'administrator' || element.role === 'moderator') {
					staffMembersData.push(element);
				}
			}
		}
		if (users.data) {
			const array = [];
				for (let i = 0; i < users.data.length; i++) {
					const element = users.data[i];
					element.badges = JSON.parse(element.badges);
					if (element.totalTime / 3600 < 30) {
						element.badges.push({ name: 'New', img: 'https://i.imgur.com/nr4A6Mb.png' });
					}
					if (element) {
						array.push(element);
					}
				}
				usersData = array;
		}
		if (dataCached.data) {
			cacheData = dataCached.data;
		}
		if (!userData || !cacheData || !usersData || !loggedIn) {
            console.log('Condition for redirect met, redirecting...');
            throw redirect(302, '/login');
        } else {
            console.log('Data available, rendering page...');
            return { userData, cacheData, usersData, loggedIn,platformData,staffMembersData };
        }
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		console.error('Error in load function:', error);
        throw redirect(302, '/login');
	}
});
