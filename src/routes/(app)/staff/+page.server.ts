import { jwtDecode } from 'jwt-decode';
import { useApi} from '../../../lib/stores';
import type { PageServerLoad } from './$types';

export const load = (async ({cookies}) => {
    const authCookie = cookies.get('authToken') as string;
    const value = jwtDecode(authCookie) as App.CookieType;
    let bankData: App.BankData[] | null = null;
    let usersData: App.FivemUser[] | null = null;
    let platformUsersData: App.PlatformUserType[] | null = null;
    let userData: App.UserType | null = null;
    let staffData: App.FivemUser[] | null = null;
    const users = await useApi(authCookie).api({
        method: "get",
        url: `/GetAllUsers`,
    });
    const user = await useApi(authCookie).api({
        method: "get",
        url: `/GetUserById/${value.userid}`,
    })
    const charData = await useApi(authCookie).api({
        method: 'get',
        url: `/GetCharactersByUserID/${value.userid}`
    })
    const platformUsers = await useApi(authCookie).api({
        method: "get",
        url: `/GetPlatformUsers`,
    })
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
            console.log(error,'tests');
            return false;
        }
        const details: App.UserType = {
            email: value.email,
            role: value.role,
            settings: value.settings,
            lastlogin: user.data.lastlogin,
            badges: user.data.badges,
            stats: value.stats,
            ...user.data
        };
        userData = details;
    }
    if (users.data) {
        const usersData2: App.FivemUser[] = users.data;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        usersData2.forEach((user:any) => {
            try {
                user.badges = JSON.parse(user.badges);
                for (let i = 0; i < user.badges.length; i++) {
                    const element = user.badges[i];
                    if (element.totalTime / 3600 < 30) {
                        user.badges.push({ name: 'New', img: 'https://i.imgur.com/nr4A6Mb.png' });
                    }
                }
            } catch (error) {
                console.log(error,'tests');
                return false;
            }
        })
        staffData = usersData2.filter((user:App.FivemUser) => user.rank === 'visualist' || user.rank === 'admin')
        usersData = users.data;
    }
    if (charData.data) {
        const bankDataFetched = await useApi(authCookie).api({
            method:'get',
            url: `/GetTransactionsFromTo/${charData.data.iban}`
        })
        if (bankDataFetched.data) {
            bankData = bankDataFetched.data;
        }
    }
    if (platformUsers.data) {
        platformUsersData = platformUsers.data;
    }
    return {userData,usersData,bankData,platformUsersData,staffData};
}) satisfies PageServerLoad;