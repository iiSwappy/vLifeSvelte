import { jwtDecode } from 'jwt-decode';
import {useApi } from '../../../lib/stores';

export const load = (async ({ cookies }) => {
	const authCookie = cookies.get('authToken') as string;
	let userData: App.UserType | null = null;
    let usersData: App.UserType[] | null = null;
    let platformUsersData: App.UserType[] | null = null;
	let vehiclesData: App.VehicleType[] | null = null;
	try {
		const data = jwtDecode(authCookie) as App.CookieType;
		const user = await useApi(authCookie).api({
			method: 'get',
			url: `/GetUserById/${data.userid}`
		})
		const vehiclesArray: App.VehicleType[] = [];
		const users = await useApi(authCookie)
		.api({
			method: 'get',
			url: '/GetAllUsers'
		})
        const platformUsers = await useApi(authCookie)
		.api({
            method: "get",
            url: `/GetPlatformUsers`,
		})
		const characters = await useApi(authCookie).api({
			method: 'get',
			url: `/GetCharactersByUserId/${user.data.id}`
		})
		if (characters.data.length > 1) {
			for (let i = 0; i < characters.data.length; i++) {
				const element = characters.data[i];
				const vehicles = await useApi(authCookie).api({
					method: 'get',
					url: `/GetVehicleByCharId/${element.id}`
				})
				vehiclesData!.push(vehicles.data)
			}
		} else {
			const vehicles: App.VehicleQueryType = await useApi(authCookie).api({
				method: 'get',
				url: `/GetVehicleByCharId/${characters.data.id}`
			})
			vehiclesArray!.push(vehicles.data)
		}
		vehiclesData = vehiclesArray;
        if (platformUsers.data) {
            platformUsersData = platformUsers.data;
        }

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
				console.log(error);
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
	} catch (error) {
		console.log(error);
		return false;
	}
	return {userData,usersData,platformUsersData,vehiclesData};
});
