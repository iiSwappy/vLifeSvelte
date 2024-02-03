// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			cookie: CookieType | null;
			user: UserType | null;
		}
		// interface PageData {}
		// interface Platform {}
		export type FireBaseConfigType = {
			apiKey: string;
			authDomain: string;
			databaseURL: string;
			projectId: string;
			storageBucket: string;
			messagingSenderId?: string;
			appId: string;
			measurementId?: string;
		}
		
		export type LanguagesType = {
			name: string;
			code: string;
			flag: string;
		}
		
		enum StatusType {
			'open',
			'closed',
			'pending'
		}
		
		export enum PriorityType {
			'low',
			'medium',
			'high',
			'critical'
		}
		
		export type TicketsType = {
			id:number;
			title:string;
			description:string;
			status:StatusType | string;
			author:string;
			closedby:string;
			priority:PriorityType | string;
			created:Date;
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			chat: Array<any>;
			userid:number;
			bucket:string;
		}
		
		export type CookieType = {
			userid: number;
			settings: SettingsData[];
			role:string;
			username: string;
			email: string;
			created: Date;
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			stats: any;
			iat: number;
			exp: number;
		}
		
		export type SettingsData = {
			profile: string;
		}
		
		export type FivemUser = {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			bankhistory: any;
			settings: { profile: string; }[];
			email: string;
			id:number;
			name:string;
			identifier:string;
			rank:string;
			ban_data:string;
			whitelisted:number;
			totalTime:number;
			warns:string;
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			badges:Array<any>;
			priority_level:number;
			bucket:string;
			lastlogin:string;
			maxchars:number;
			created:Date;
			codes:string;
		}
		
		enum Gender {
			'male',
			'female'
		}
		
		export type CharacterDataType = {
			id: number;
			name: string;
			age: number;
			dob: string;
			gender: Gender;
			cash: number;
			bank: number;
			installments: number;
			debtrate: number;
			debt:number;
			debtsmiss:number;
			paycheck: number;
			licenses: string[];
			phonenumber: string;
			job: string;
			isDead: boolean;
			lastLocation: string;
			ssc: string;
			iban: string;
			health: string;
			insurance: string;
			lastlogin: string;
			pin: number;
			userid: number;
			created: Date;
		}
		
		export type CacheDataType = {
			usersOnline: number[];
			uptime: string;
			uptimePercentage: number;
		}
		
		export type NotificationType = {
			id: number;
			title: string;
			message: string;
			type: string;
		}
		
		export type UsersOnlineType = {
			id: number;
		}
		
		export type PhotoType = {
			name: string;
			url: string;
			type: string;
		}
		
		export type LanguageType = {
			name: string;
			code: string;
			flag: string;
		}
		
		export type BankData = {
			id:number;
			type:string;
			description:string;
			from:string;
			to:string;
			amount:number;
			time:string | TimeRanges;
			date:string | Date;
		}

		export type TicketType = {
			title: string;
			description: string;
			priority: number;
			target: string;
		}
		
		export type FormType = {
			email: string;
			password: string;
			code: string;
		}
		
		export type AnnouncementType = {
			title: string;
			method: string | string[];
			type: string | string[];
			content: string;
			author?: string;
			created: string | Date;
			selectedType: string;
			selectedMethod: string;
			thumbnail: string;
		}
		
		export type AnnouncementsType = {
			title: string;
			date: string | Date;
			author: string;
			method: string;
			type: string;
			content: string;
			created: string | Date;
		}[]
		
		export type ErrorType = {
			state: boolean;
			message: string;
		}
		
		export type ChatType = {
			id:number;
			author:string;
			message:string;
			date: string | Date;
		}[]

		export type RegisterForm = {
			username: string;
			email: string;
			password: string;
			code: string;
		}
		
		export type UserForm = {
			username: string;
			password: string;
		}
		export type VehicleQueryType = {
			data: VehicleType;
		}
		export type VehicleType = {
			id:number,
			vehicle: string,
			plate: string,
			name: string,
			coords: string,
			rarity: number,
			modifications: string,
			charid: number,
			stash: string,
			trunk: string,
			parking: string,
			rent: number,
			impounded:number,
			deformation:string,
			mileage:number,
			history: string,
			lastpaid: string,
		}
		export type UserType = {
			email: string;
			name: string;
			id:number;
			lastLogin: string;
			settings: SettingsData;
			bucket: string;
			role: string;
			badges: string[] | null;
			ban_data: string;
			codes: string;
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			stats: any;
			created: string;
			priority_level: number;
			rank: string;
			totalTime: number;
			warns: string | string[] | null;
			whitelisted: number;
		}
		
		export type PlatformUserType = {
			id: number;
			username: string;
			email: string;
			role: string;
			created: Date;
			settings: SettingsData[];
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			stats: any;
			userid: number;
			lastlogin: string;
			totalTime: number;
			userId: number;
		}
		export type ErrorBagType = {
			password: string | null;
			username: string | null;
			message: string | null;
		}
		
		export type AuthParams = {
			email:string,
			password: string,
			code?:string
		}
	}
}

export {};
