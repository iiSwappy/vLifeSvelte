import { jwtDecode } from 'jwt-decode';
import { useApi } from 'libs/stores';
import type { PageServerLoad } from './$types';

export const load = (async ({ cookies }) => {
	const authCookie = cookies.get('authToken') as string;

	let userData: App.UserType | null = null;
	let cacheData: App.UserType[] | null = null;
	let usersData: App.UserType[] | null = null;
	let online7days: number = 0;
	let loggedIn: boolean = false;
	if (!authCookie) {
		return;
	}
	try {
		const data = jwtDecode(authCookie) as App.CookieType;
		const user = await useApi(authCookie).api({
			method: 'get',
			url: `/GetUserById/${data.userid}`
		});
		const dataCached = await fetch('http://178.33.106.202:3000/getCacheData', { method: 'get' });
		const dataText = await dataCached.json();
		const users = await useApi(authCookie).api({
			method: 'get',
			url: '/GetAllUsers'
		});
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
				console.log(error, 'tests');
				return false;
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
		if (users.data) {
			const array = [];
			const currentDate = new Date();
			const sevenDaysAgo = new Date();
			sevenDaysAgo.setDate(currentDate.getDate() - 7);

			let counter = 0;
			for (let i = 0; i < users.data.length; i++) {
				const element = users.data[i];
				element.badges = JSON.parse(element.badges);
				if (element.totalTime / 3600 < 30) {
					element.badges.push({ name: 'New', img: 'https://i.imgur.com/nr4A6Mb.png' });
				}
				array.push(element);
				const loginDate = new Date(element.lastLogin); // Assuming element.loginTime is a valid date string or timestamp
				if (loginDate >= sevenDaysAgo && loginDate <= currentDate) {
					counter++;
				}
			}

			online7days = counter;
			usersData = array;
		}
		if (dataText.data) {
			cacheData = dataText.data;
		}
	} catch (error) {
		console.log(error, 'tests');
		return false;
	}
	return { userData, cacheData, usersData, loggedIn, online7days };
}) as PageServerLoad;
