/* eslint-disable @typescript-eslint/no-explicit-any */
import { writable, type Writable,get } from "svelte/store";
import axios from 'axios';
import { goto } from "$app/navigation";
import { jwtDecode } from "jwt-decode";
import moment from "moment";
export const useApi = (cookie:string) => {
    const baseURL = `http://178.33.106.202:8080`
    const api = axios.create({
        baseURL,
        headers: {
            Authorization: `Bearer ${cookie}`
        }
    })
    return {api};
}
export function createUserStore() {
    const users = writable([{name: "Cacat"}])
    const setUsers = (newUser: App.FivemUser) => {
        users.update(currentUsers => {
            return [...currentUsers, newUser]
        });
    };
    return {
        subscribe: users.subscribe,
        setUsers
    }
}

export const userStore  = createUserStore();

export const news: Writable<string> = writable("Welcome to our new website!")
export const notifications: Writable<any> = writable([]);
export const tickets : Writable<App.TicketsType[]> = writable([]);
export const ranks = writable([{ name: "visualist", color: "purple-700" },{ name: "admin", color: "red-700" },{name: "user", color: "gray-600"}]);
export const roles = writable([{ name: "administrator", color: "red-700" },
{ name: "moderator", color: "green-600" },
{ name: "vip", color: "yellow-500" },
{ name: "user", color: "gray-600" },]);
export const onlinelast7days: Writable<number> = writable(0);
export const uptime: Writable<number> = writable(0);
export const selectedTicket: Writable<App.TicketsType | object> = writable({});
export const onlinePlayers: Writable<[]> = writable([]);
export const languages: Writable<App.LanguagesType[]> = writable([{ name: "English", code: "en", flag: "../../gb.svg" },
{ name: "Romanian", code: "ro", flag: "../../ro.svg" },
{ name: "German", code: "de", flag: "../../de.svg" },
{ name: "French", code: "fr", flag: "../../fr.svg" },
{ name: "Spanish", code: "es", flag: "../../es.svg" },
{ name: "Italian", code: "it", flag: "../../it.svg" },
{ name: "Poland", code: "pl", flag: "../../pl.svg" },]);
export const selectedLanguage: Writable<App.LanguagesType> = writable({ name: "English", code: "en", flag: "../../gb.svg" });
export const selectedUser: Writable<App.FivemUser> = writable();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const usersOnline:Writable<any> = writable([]);
export const uptimeFormat: Writable<string> = writable("");
export const users: Writable<App.FivemUser[]> = writable([]);
export const platformUsers: Writable<App.PlatformUserType[]> = writable([]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const averagePlaytime: Writable<any> = writable(0);
export const darkmode: Writable<boolean> = writable(false);
export const staffMembers: Writable<App.FivemUser[]> = writable([]);
export const spent = writable({week1: 0,week2: 0});
export const income = writable({week1: 0,week2: 0});
export const announcements: Writable<App.AnnouncementsType> = writable([]);
export const authenticated: Writable<boolean> = writable(false);
export const graphDays = writable([]);
export const character: Writable<App.CharacterDataType> = writable();
export const bankHistory: Writable<App.BankData[]> = writable([]);
export const vehiclesData: Writable<App.VehicleType[]> = writable([]);
export const user: Writable<App.UserType> = writable();
export const timeline = writable([
    {
        title: "All Hands Meeting",
        subtitle: "Hangouts",
        content: "Test.",
    }
]);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useCookie = (name: string): any => {
    if (typeof window === 'undefined') {
        // We're on the server, return null or handle appropriately
        return null;
    }

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()!.split(';').shift();
};
export const setVehiclesData = (newVehicles: []) => {
    vehiclesData.set(newVehicles);
}
export async function setCookie(name:string, value:string, days:number) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const setAnnouncements = (newAnnouncements: any) => {
    announcements.set(newAnnouncements);
}

export async function getAnnouncements() {
  const cookieValue = document.cookie.split('; ').find(row => row.startsWith('authCookie='))!.split('=')[1];

  if (!cookieValue) {
    console.error('No auth cookie found');
    return;
  }

  try {
    const response = await fetch('/GetAllAnnouncements', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${cookieValue}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      announcements.set(data);
    } else {
      console.error('Failed to fetch announcements:', response.status);
    }
  } catch (error) {
    console.error('Error fetching announcements:', error);
  }
}
export async function createAnnouncement(formData: App.AnnouncementType) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const newAnnouncement: any = {
        title: formData.title,
        content: formData.content,
        type: formData.selectedType,
        method: formData.selectedMethod,
        author: get(user).name,
        thumbnail: formData.thumbnail,
    };
    announcements.update(currentAnnouncements => {      
        return [...currentAnnouncements, newAnnouncement]
    });
    useApi(useCookie('authCookie')).api({
        method: 'POST',
        url: '/CreateAnnouncement',
        data: {
            title: newAnnouncement.title,
            type: newAnnouncement.type,
            method: newAnnouncement.method,
            content: newAnnouncement.content,
            author: newAnnouncement.author,
            thumbnail: newAnnouncement.thumbnail,
        }
    })
}
export const setLast7Days = (newLast7Days: number) => {
    onlinelast7days.set(newLast7Days);
}
export const setCachedData = (data:App.CacheDataType) => {
    uptimeFormat.set(data.uptime);
    usersOnline.set(data.usersOnline);
    uptime.set(data.uptimePercentage);
    const avgTime = get(users).reduce((a,b)=> a+b.totalTime, 0)/ get(users).length / 3600;
    averagePlaytime.set(avgTime);
}
export const avgqueue = writable(0);
export const sendnotify = (notificare: App.NotificationType) => {
    const notificationsLength = get(notifications).length;
    if (notificationsLength === 0) {
        notificare.id = 1;
    } else {
        notificare.id = get(notifications)[notificationsLength - 1].id + 1;
    }
    addNotification(notificare);
    const audio = new Audio("../../notification.mp3");
    audio.volume = 0.2;
    audio.play();
    setTimeout(() => {
        animateCSS(".notificare"+notificare.id, "bounceOutRight").then(() => {
            clearNotification(notificare.id);
        })
    }, 5000);
}

export const clearNotification = (id: number) => {
    const notification = get(notifications).find((x: App.NotificationType) => x.id === id);
    if (notification) {
        const index = get(notifications).indexOf(notification);
        notifications.update(currentNotifications => {
            currentNotifications.splice(index, 1);
        });
    }
}
export const addNotification = (notificare: App.NotificationType) => {
    notifications.update(currentNotifications => {
        return [...currentNotifications, notificare]
    });
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const animateCSS = (element: any, animation: string, prefix = "animate__") =>
// We create a Promise and return it
new Promise((resolve) => {
  const animationName = `${prefix}${animation}`;
  const node = document.querySelector(element);
  node.classList.add(`${prefix}animated`, animationName);

  // When the animation ends, we clean the classes and resolve the Promise
  function handleAnimationEnd(event: Event) {
    event.stopPropagation();
    node.classList.remove(`${prefix}animated`, animationName);
    resolve("Animation ended");
  }

  node.addEventListener("animationend", handleAnimationEnd, { once: true });
});

export const selectLanguage = (language: App.LanguagesType) => {
    selectedLanguage.set(language);
    localStorage.setItem("selectedLanguage", JSON.stringify(language));
}
export const setOnlinePlayers = (newPlayers: []) => {
    onlinePlayers.set(newPlayers);
}
export const setStaffMembers = (newStaff: App.FivemUser[]) => {
    staffMembers.set(newStaff);
}
export const setBankData = (newBankData: App.BankData[]) => {
    bankHistory.set(newBankData);
}
export const setUsers = (newUsers: App.FivemUser[]) => {
    users.set(newUsers);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (get(users)) {
    const staff: App.FivemUser[] = get(users).filter((user:App.FivemUser) => user.rank === 'visualist' || user.rank === 'admin');
    staffMembers.set(staff);
    }
}
export const closeTicket = (id: number, cookie:string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ticket: App.TicketsType = get(tickets).find((x: App.TicketsType) => x.id === id) as App.TicketsType;
    if (ticket) {
        useApi(cookie).api({
            method: 'put',
            url: '/SendMessage',
            data: {
                author: get(user).name,
                date: moment().format('DD/MM/YYYY HH:mm:ss'),
                message: `Ticket has been closed by ${get(user).name}`,
                ticketid: id,
            }
        })
        const index: number = get(tickets).indexOf(ticket);
        ticket.closedby = get(user).name;
        ticket.status = "1";
        // set tickets[index] to ticket
        tickets.update((currentTickets: App.TicketsType[]) => {
            const updatedTickets = [...currentTickets];
            updatedTickets[index] = ticket;
            return updatedTickets;
        });
        useApi(cookie).api({
            method: 'put',
            url: `/CloseTicket/${id}`,
        })
        sendnotify({id: 0,title: "Ticket closed", message: `Ticket #${ticket.id} has been closed`, type: "success"});
    }
}

export const deleteTicket = (id:number, cookie:string) => {
    const ticket: App.TicketsType = get(tickets).find((x: App.TicketsType) => x.id === id) as App.TicketsType;
    if (ticket) {
        const index = get(tickets).indexOf(ticket);
        tickets.update((currentTickets: App.TicketsType[]) => {
            return currentTickets.splice(Number(index), 1);
        });
        useApi(cookie).api({
            method: 'delete',
            url: `/DeleteTicket/${id}`,
        })
        sendnotify({
            id: 0,
            title: "Ticket deleted",
            message: `Ticket #${ticket.id} has been deleted`,
            type: "success"
        })
        return goto("/tickets/private", {replaceState: true});
    }
}

export const setPlatformUsers = (newUsers: App.PlatformUserType[]) => {
    platformUsers.set(newUsers);
}
export const setRankUser = (newRole: string,id:number,cookie:string):Promise<void> => {
    const userData = get(users).find((x: App.FivemUser) => x.id === id);
    if (userData) {
        user.update((currentUsers: App.UserType) => {
            currentUsers.role = newRole;
            return currentUsers;
        });
        return useApi(cookie).api({
            url: `/UpdateUser/${id}`,
            method: 'put',
            data: {role: newRole},
        })
    }
    return Promise.reject(new Error('User not found'));
}
export const setRoleUser = (newRank: string, id: number, cookie:string): Promise<void> => {
    const userData = get(platformUsers).find((x: App.PlatformUserType) => x.userid === id);
    if (userData) {
        user.update((currentUsers: App.UserType) => {
            currentUsers.rank = newRank;
            return currentUsers;
        });
        return useApi(cookie).api({
            url: `/UpdatePlatformUser/${id}`,
            method: 'put',
            data: {role: newRank},

        })
    }
    return Promise.reject(new Error('User not found'));
}

export const setIsLoggedIn = (isLoggedIn: boolean) => {
    authenticated.set(isLoggedIn);
}

export const changeNews = (newNews: string) => {
    news.set(newNews);
}

export const setUser = (newUser: App.UserType) => {
    user.set(newUser);
}

export const dateToSeconds = (dateStr: any):number => {
    const year = parseInt(dateStr.substr(0, 4),10);
    const month = parseInt(dateStr.substr(5, 2),10) - 1;
    const day = parseInt(dateStr.substr(8, 2),10);

    const dateObj = new Date(year, month, day);

    return Math.floor(dateObj.getTime() / 1000.0);
}

export const CheckIfThisWeek = (date: string): boolean | null => {
    const year = parseInt(date.substr(0, 4),10);
    const month = parseInt(date.substr(5, 2),10) - 1;
    const day = parseInt(date.substr(8, 2),10);

    const givenDate = new Date(year, month, day);
    const currentDate = new Date();

    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    if (givenDate >= startOfWeek && givenDate <= endOfWeek) {
        return true;
    }

    const startOfLastWeek = new Date(startOfWeek);
    startOfLastWeek.setDate(startOfWeek.getDate() - 7);

    const endOfLastWeek = new Date(startOfLastWeek);
    endOfLastWeek.setDate(startOfLastWeek.getDate() + 6);

    if (givenDate >= startOfLastWeek && givenDate <= endOfLastWeek) {
        return false;
    }

    return null;
}

export const getChartData = () => {
    if (get(bankHistory).length > 0) {
        get(bankHistory).forEach((x: App.BankData) => {
            const seconds: number = dateToSeconds(x.date);
            const dateTime: Date = new Date(seconds * 1000);
            const year: number = dateTime.getFullYear();
            const month: number = dateTime.getMonth() + 1;
            const day: number = dateTime.getDate();

            const formattedDate: string = `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
            const isInCurrentWeek: boolean | null = CheckIfThisWeek(formattedDate);

            if (isInCurrentWeek) {

                if (x.from === get(character).iban) {
                    spent.update(currentSpent => {
                        currentSpent.week1 += x.amount;
                        return currentSpent;
                    });
                } else {
                    income.update(currentIncome => {
                        currentIncome.week1 += x.amount;
                        return currentIncome;
                    });
                }
            } else {
                if (x.from === get(character).iban) {
                    spent.update(currentSpent => {
                        currentSpent.week2 += x.amount;
                        return currentSpent;
                    });
                } else {
                    income.update(currentIncome => {
                        currentIncome.week2 += x.amount;
                        return currentIncome;
                    });
                }
            }
            for (let i = 0; i < 7; i++) {
                const currentDate = new Date(Date.now() - i * 86400 * 1000)
                  .toISOString()
                  .split("T")[0];
                if (formattedDate === currentDate) {
                  if (x.from === get(character).iban) {
                    eval(`day${i + 1}_total += v.amount`);
                  } else {
                    eval(`day${i + 1}_total -= v.amount`);
                  }
                }
              }
        });
    }
}

export const getBankHistoryUser = async (id:number,cookie:string) => {
    const charData = await useApi(cookie).api({method:'get',url: `/GetCharactersByUserID/${id}`}) 
    if (charData.data) {
        const bankData = await useApi(cookie).api({method:'get',url: `/GetTransactionsFromTo/${charData.data[0].iban}`});
        if (bankData.data) {
            return bankData.data;
        }
    }
}

export const getBankHistory = async (cookie:string) => {
    const data = jwtDecode(cookie) as App.CookieType;
    const charData = await useApi(cookie).api({
        method: 'get',
        url: `/GetCharactersByUserID/${data.userid}`,
    })
    if (charData.data) {
        character.set(charData.data[0]);
    }
    const bankData = await useApi(cookie).api({
        method: 'get',
        url: `/GetTransactionsFromTo/${get(character).iban}`,
    });
    if (bankData.data) {
        bankHistory.set(bankData.data);
    }
}

export const getPlatformUsers = async (cookie:string) => {
    const {data,request} = await useApi(cookie).api({
        method: 'get',
        url: '/GetPlatformUsers',
    });
    if (request.status === 200 && data) {
        setPlatformUsers(data);
    }
}

export const getPlatformUsers2 = async (cookie:string) => {
    const {data,request} = await useApi(cookie).api({
        method: 'get',
        url: '/GetPlatformUsers',
    });
    if (request.status === 200 && data) {
        return data
    }
}

export const createTicket = async (cookie:string, title:string,description:string,author: string,closedby:string,priority: App.PriorityType | string, userid:number,bucket:string) => {
    await useApi(cookie).api({
        method: 'post',
        url: '/CreateTicket',
        data: {
            title: title,
            description: description,
            author: author,
            closedby: closedby,
            priority: priority,
            created: new Date(),
            userid: userid,
            bucket: bucket,
        }
    }).then(() => {
        sendnotify({
            id: 0,
            title: "Ticket created",
            message: 'Your ticket has been created',
            type: "success"
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        new Promise((resolve:any) => {
            resolve(true)
        })
    })
}

export const setTicket = (ticket: App.TicketsType) => {
    if (ticket) {
        selectedTicket.set(ticket);
        return goto(`/tickets/viewticket-${ticket.id}`, {replaceState: true});
    }
}

export const getData = async (cookie:string) => {
    if (cookie) {
        const cookieInfo = jwtDecode(cookie) as App.CookieType;
        try {
            const {request} = await useApi(cookie).api({
                method: 'get',
                url: '/ping'
            });
            if (request.status !== 200) {
                return goto('/maintenance', {replaceState: true});
            } else {
                const {data,request} = await useApi(cookie).api({
                    method: 'get',
                    url: `/GetUserById/${cookieInfo.userid}`
                })
                if (request.status === 200) {
                    const platformUser: any = await useApi(cookie).api({
                        method: 'get',
                        url: `/GetPlayformUserById/${cookieInfo.userid}`
                    })
                    try {
                        data.badges = JSON.parse(data.badges);
                        const details: App.UserType = {
                            email: platformUser.data.email,
                            role: platformUser.data.role,
                            settings: platformUser.data.settings,
                            badges: data.badges,
                            id: data.id,
                            ...data,
                        };
                        user.set(details);
                        authenticated.set(true);
                    } catch (error) {
                        console.error(error);
                    }
                    const ticketsData = await useApi(cookie).api({
                        method:'get',
                        url: '/GetAllTickets',
                    });
                    if (ticketsData.status === 200) {
                        tickets.set(ticketsData.data);
                    }
                    bankHistory.set([]);
                    getBankHistory(cookie);
                    const userPlatform = await useApi(cookie).api({
                        method: 'get',
                        url: '/GetPlatformUsers',
                    });
                    if (userPlatform.status === 200) {
                        setPlatformUsers(userPlatform.data);
                    }
                    const usersData = await useApi(cookie).api({
                        method: 'get',
                        url: '/GetAllUsers',
                    })
                    if (usersData.status === 200) {
                        const array = [];
                        try {
                            const currentDate = new Date();
                            const sevenDaysAgo: any = new Date().setDate(currentDate.getDate() - 7);
                            let counter: number = 0;
                            for (let i = 0; i < usersData.data.length; i++) {
                                const element = usersData.data[i];
                                element.badges = JSON.parse(element.badges);
                                const loginDate = convertToDate(element.lastlogin);
                                if (loginDate >= sevenDaysAgo && loginDate <= currentDate) {
                                    counter++;
                                }
                                if (element.totalTime / 3600 < 30) {
                                    element.badges.push({
                                        name: 'New',
                                        img: 'https://i.imgur.com/nr4A6Mb.png'
                                    })
                                }
                                array.push(element);
                                
                            }
                            onlinelast7days.set(counter);
                        } catch (error) {
                            console.log(error,'tests');
                            
                        }
                        averagePlaytime.set(array.reduce((a,b)=> a+b.totalTime, 0)/ array.length / 3600);
                        setUsers(array);
                    }
                    const cacheData = await useApi(cookie).api({
                        method: 'get',
                        url: '/GetCacheData'
                    });
                    if (cacheData.status === 200) {
                        setCachedData(cacheData.data);
                    }
                } else {
                    const {request} = await useApi(cookie).api({
                        method: 'post',
                        url: '/logout'
                    });
                    if (request.status === 200) {
                        let authCookie = useCookie('authCookie');
                        // eslint-disable-next-line @typescript-eslint/no-unused-vars
                        authCookie = null
                        setIsLoggedIn(false);
                        return goto('/login', {replaceState: true});
                    }
                }
            }
        } catch (error) {
            const cacheData = await useApi(cookie).api({
                method: 'get',
                url: '/GetCacheData'
            });
            if (cacheData.status === 200) {
                setCachedData(cacheData.data);
            }
        }
    }
}

export const checkRoleAdmin = () => {
    if (get(user).role === "administrator") {
        return true;
    }
    return false;
}

export const convertToDate = (dateString:string):Date => {
    return new Date(dateString);
}

export const setSelectedUser = (user:App.FivemUser) => {
    selectedUser.set(user);
}

export const changeUptime = (newUptime:number) => {
    uptime.set(newUptime);
}