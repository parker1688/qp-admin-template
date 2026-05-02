import request from "@/utils/request";

export const enum cfgListApi {
	/**用户返水 */
	fcGameRebateFindPage = "fcGameRebate/findPage",
	fcGameRebateSave = "fcGameRebate/save",
	fcGameRebateUpdate = "fcGameRebate/update",
	fcGameRebateDelete = "fcGameRebate/delete",
	/**返水记录表 */
	fcUserRebateRecordsFindPage = "fcUserRebateRecords/findPage",
	/**周领取礼金记录 */
	fcVipWeekGiftFindPage = "fcVipWeekGift/findPage",
	/**月奖金领取记录 */
	fcVipMonthGiftFindPage = "fcVipMonthGift/findPage",
	/**用户VIP升级记录 */
	fcUserVipRecordFindPage = "fcUserVipRecord/findPage",
	/**文本导航 */
	addNavConfig = "guide/save",
	queryNavConfig = "guide/findPage",
	delNavConfig = "guide/delete",
	editNavConfig = "guide/update",
	/**广告栏 */
	adsCarouselFindPage = "adsCarousel/findPage",
	adsCarouselFindByKey = "adsCarousel/findByKey",
	adsCarouselSave = "adsCarousel/save",
	adsCarouselUpdate = "adsCarousel/update",
	adsCarouselDelete = "adsCarousel/delete",
	/**app开屏页 */
	splashScreenFindPage = "splashScreen/findPage",
	splashScreenFindByKey = "splashScreen/findByKey",
	splashScreenSave = "splashScreen/save",
	splashScreenUpdate = "splashScreen/update",
	splashScreenDelete = "splashScreen/delete",

}

declare global {
	interface requsetDataType {
		[cfgListApi.fcGameRebateFindPage]: {
			current?: number;//	第几页
			pageSize?: number;//	每页显示数目
			game_type?: string;//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish
		}
		[cfgListApi.fcGameRebateSave]: {
			game_type: string;//	游戏类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
			bonus_rate: number;//	返水比例
			min_bet_amount: number;//	最少打码
			max_bet_amount: number;//	最高打码
			describe: string;//	描述
		}
		[cfgListApi.fcGameRebateUpdate]: {
			id: string;//	id
			game_type: string;//	游戏类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
			bonus_rate: number;//	返水比例
			min_bet_amount: number;//	最少打码
			max_bet_amount: number;//	最高打码
			describe: string;//	描述
		}
		[cfgListApi.fcGameRebateDelete]: {
			id: string;//	id
		}
		[cfgListApi.fcUserRebateRecordsFindPage]: {
			current?: number;//	第几页
			pageSize?: number;//	每页显示数目
			user_id?: string;//	用户 id
			user_name?: string;//	用户 name
			venue_code?: string;//	场馆 code
			game_type?: string;//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
			merchant_code?: string;//	商户code
			startAt?: string;//	开始时间
			endAt?: string;//	结束时间
		}
		[cfgListApi.fcVipWeekGiftFindPage]: {
			user_id?: string;//	用户编码
			user_name: string;//	用户名
			current?: number;//	第几页
			pageSize?: number;//	每页显示数目
			merchant_code?: string;//	商户Code
		}
		[cfgListApi.fcVipMonthGiftFindPage]: {
			user_id?: string;//	用户编码
			user_name: string;//	用户名
			current?: number;//	第几页
			pageSize?: number;//	每页显示数目
			merchant_code?: string;//	商户Code
		}

		[cfgListApi.fcUserVipRecordFindPage]: {
			user_id?: string;//	用户编码
			user_name: string;//	用户名
			merchant_code?: string;
			current?: number;//	第几页
			pageSize?: number;//	每页显示数目
		}
		[cfgListApi.addNavConfig]: {
			key: string;//入口key
			name: string; //入口中文名
			data: string;//导航栏数据
		}
		[cfgListApi.queryNavConfig]: {
			current?: number;
			pageSize?: number;
			key?: string;//入口key
			name?: string; //入口中文名
			id?: string;//id
		}
		[cfgListApi.delNavConfig]: {
			id: string
		}
		[cfgListApi.editNavConfig]: {
			key: string;//入口key
			name: string; //入口中文名
			id: string;//id
			data: string
		}

		[cfgListApi.adsCarouselFindPage]: {
			merchant_code?: string;//	商户code
		}
		[cfgListApi.adsCarouselFindByKey]: {
			merchant_code?: string;//	商户code
			id?: string;//	广告栏ID
			key?: string;//	广告栏key
			name?: string;//	广告栏名称
		}
		[cfgListApi.adsCarouselSave]: {
			merchant_code: string;//	商户code
			key: string;//	广告栏key
			name: string;//	广告栏名称
			is_carousel: number;//	是否轮播（0 否；1 是）
			sources: string;//	图片集数据
			sort:number;
		}
		[cfgListApi.adsCarouselUpdate]: {
			id: string;//	ID
			merchant_code: string;//	商户code
			key: string;//	广告栏key
			name: string;//	广告栏名称
			is_carousel: number;//	是否轮播（0 否；1 是）
			sources: string;//	图片集数据
			status: number;
			jumpto:string;
			sort:number;
		}
		[cfgListApi.adsCarouselDelete]: {
			id: string;//	ID
		}

		[cfgListApi.splashScreenFindPage]: {
			merchant_code?: string;//	商户code
		}
		[cfgListApi.splashScreenFindByKey]: {
			id?: string;//	ID
			merchant_code?: string;//	商户code
		}
		[cfgListApi.splashScreenSave]: {
			merchant_code: string;//	商户code
			logo_img?: string;//	logo图片
			banner_img?: string;//	banner图片
			screen_img: string;//	开屏图片（底图）
		}
		[cfgListApi.splashScreenUpdate]: {
			id: string;//	ID
			merchant_code: string;//	商户code
			logo_img?: string;//	logo图片
			banner_img?: string;//	banner图片
			screen_img: string;//	开屏图片（底图）
		}
		[cfgListApi.splashScreenDelete]: {
			id: string;//	ID
		}
	}

	interface responseDataType {
		[cfgListApi.fcGameRebateFindPage]: {
			id: string;//	id
			game_type: string;//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
			bonus_rate: number;//	返水比例
			min_bet_amount: number;//	最少打码量
			max_bet_amount: number;//	最大打码量
			describe: string;//	描述
			create_by: string;//	创建人
			update_by: string;//	修改人
			create_time: string;//	创建时间
			update_time: string;//	修改时间
		}
		[cfgListApi.fcGameRebateSave]: {}
		[cfgListApi.fcGameRebateUpdate]: {}
		[cfgListApi.fcGameRebateDelete]: {}
		[cfgListApi.fcUserRebateRecordsFindPage]: {
			id: string;//	id
			user_id: string;//	用户 id
			user_name: string;//	用户 name
			level: number;//	用户等级
			venue_code: string;//	场馆 code
			game_type: string;//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
			batch_bet_amount: number;//	批次打码量
			his_bet_amount: number;//	历史累计打码量
			bet_amount: number;//	场馆打码量
			bonus_rate: number;//	返水比例
			bonus_amount: number;//	返水金额
			rebate_type: number;//	发放类型 1: 系统发放 2:手动发放 3:用户领取
			status: number;//	状态 1: 已完成 2:发放中 3: 失败
			remarks: string;//	备注
			merchant_code: string;//	商户code
			create_by: string;//	创建人
			update_by: string;//	修改人
			create_time: string;//	创建时间
			update_time: string;//	修改时间
		}
		[cfgListApi.fcVipWeekGiftFindPage]: {
			vip_name: string;//	vip名称
			level: number;//	vip等级
			user_id: string;//	用户编码
			user_name: string;//	用户名
			week: string;//	周编号
			bonus_amount_issue: number;//	领取金额
			create_time: string;//	领取时间
		}
		[cfgListApi.fcVipMonthGiftFindPage]: {
			vip_name: string;//	vip名称
			level: number;//	vip等级
			user_id: string;//	用户编码
			user_name: string;//	用户名
			month: string;//	月编号
			bonus_amount_issue: number;//	领取金额
			create_time: string;//	领取时间
		}
		[cfgListApi.fcUserVipRecordFindPage]: {
			vip: string;//	升级后vip名称
			level: number;//	vip等级
			user_id: string;//	用户编码
			user_name: string;//	用户名
			bonus: number;//	晋级奖金
			issue_bonus: number;//	领取金额
			update_time: string;//	领取时间
			create_time: string;//	升级时间
			befor_vip: string;//	升级前等级
			total_bet_amount: number;//	升级时投注总额
		}
		[cfgListApi.addNavConfig]: {}
		[cfgListApi.queryNavConfig]: {
			id: string;
			key: string;
			name: string;
			data: string;
			create_time: string;
			update_time: string;
		}
		[cfgListApi.delNavConfig]: {}
		[cfgListApi.editNavConfig]: {}

		[cfgListApi.adsCarouselFindPage]: {
			id: string;//	ID
			merchant_code: string;//	商户code
			key: string;//	广告栏key
			name: string;//	广告栏名称
			is_carousel: number;//	是否轮播（0 否；1 是）
			sources: string;//	图片集数据
			create_time: string;//	创建时间
			update_time: string;//	修改时间
			status: number;//	状态
			source_num: number;//	图片数量
			sort:number;
		}
		[cfgListApi.adsCarouselFindByKey]: {
			id: string;//	ID
			merchant_code: string;//	商户code
			key: string;//	广告栏key
			name: string;//	广告栏名称
			is_carousel: number;//	是否轮播（0 否；1 是）
			sources: string;//	图片集数据
			create_time: string;//	创建时间
			update_time: string;//	修改时间
			status: number;//	状态
			source_num: number;//	图片数量
		}
		[cfgListApi.adsCarouselSave]: {}
		[cfgListApi.adsCarouselUpdate]: {}
		[cfgListApi.adsCarouselDelete]: {}

		[cfgListApi.splashScreenFindPage]: {
			id: string;//	组ID
			merchant_code: string;//	商户code
			merchant_name: string;//	商户名称
			logo_img: string;//	logo图片
			banner_img: string;//	banner图片
			screen_img: string;//	开屏图片（底图）
			create_time: string;//	创建时间
			update_time: string;//	修改时间
		}
		[cfgListApi.splashScreenFindByKey]: {
			id: string;//	组ID
			merchant_code: string;//	商户code
			merchant_name: string;//	商户名称
			logo_img: string;//	logo图片
			banner_img: string;//	banner图片
			screen_img: string;//	开屏图片（底图）
			create_time: string;//	创建时间
			update_time: string;//	修改时间
		}
		[cfgListApi.splashScreenSave]: {}
		[cfgListApi.splashScreenUpdate]: {}
		[cfgListApi.splashScreenDelete]: {}
	}
}

type MappedResponseDataType<T extends cfgListApi> = {
	[K in T]: {
		data: responseDataType[K][];
		total: number;
		page_no: number;
		page_size: number;
		success: boolean;
		code: number;
		msg: string;
		timestamp: string;
	};
};

export async function requestGameManageInfo<T extends cfgListApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
	let params: Partial<requsetDataType[T]> = {};
	Object.keys(data).forEach((_key) => {
		const key = _key as keyof typeof data;
		if ((data as any)[key] !== '') {
			params[key] = data[key];
		}
	});

	switch (port) {
		case cfgListApi.fcGameRebateFindPage:
		case cfgListApi.fcUserRebateRecordsFindPage:
		case cfgListApi.fcVipWeekGiftFindPage:
		case cfgListApi.fcVipMonthGiftFindPage:
		case cfgListApi.fcUserVipRecordFindPage:
		case cfgListApi.queryNavConfig:
		case cfgListApi.adsCarouselFindPage:
		case cfgListApi.adsCarouselFindByKey:
		case cfgListApi.splashScreenFindPage:
		case cfgListApi.splashScreenFindByKey:
			return request.get({ url: `/api/${port}`, params });
		case cfgListApi.fcGameRebateSave:
		case cfgListApi.fcGameRebateUpdate:
		case cfgListApi.fcGameRebateDelete:
		case cfgListApi.addNavConfig:
		case cfgListApi.delNavConfig:
		case cfgListApi.editNavConfig:
		case cfgListApi.adsCarouselSave:
		case cfgListApi.adsCarouselUpdate:
		case cfgListApi.adsCarouselDelete:
		case cfgListApi.splashScreenSave:
		case cfgListApi.splashScreenUpdate:
		case cfgListApi.splashScreenDelete:
			return request.post({ url: `/api/${port}`, params });
		default:
			throw new Error(`Unsupported API endpoint: ${port}`);
	}
}