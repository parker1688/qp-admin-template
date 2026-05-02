import request from "@/utils/request";

export const enum gameManageApi {
    /* 包网商场馆 */
    fcMerchantVenueFindPage = "fcMerchantVenue/findPage",
    fcMerchantVenueFindByKey = "fcMerchantVenue/findByKey",
    fcMerchantVenueSave = "fcMerchantVenue/save",
    fcMerchantVenueUpdate = "fcMerchantVenue/update",
    fcMerchantVenueDelete = "fcMerchantVenue/delete",

    /* 包网商户 */
    fcMerchantFindPage = "fcMerchant/findPage",
    fcMerchantFindByKey = "fcMerchant/findByKey",
    fcMerchantSave = "fcMerchant/save",
    fcMerchantUpdate = "fcMerchant/update",
    fcMerchantDelete = "fcMerchant/delete",

    /* 游戏场馆 */
    fcVenueFindPage = "fcVenue/findPage",
    fcVenueFindByKey = "fcVenue/findByKey",
    fcVenueSave = "fcVenue/save",
    fcVenueUpdate = "fcVenue/update",
    fcVenueDelete = "fcVenue/delete",

    /* 游戏列表 */
    fcVenueGameFindPage = "fcVenueGame/findPage",
    fcVenueGameFindByKey = "fcVenueGame/findByKey",
    fcVenueGameSave = "fcVenueGame/save",
    fcVenueGameUpdate = "fcVenueGame/update",
    fcVenueGameDelete = "fcVenueGame/delete",

    /**跑马灯管理 */
    fcSiteNotifyMarqueeSave = "fcSiteNotifyMarquee/save",
    fcSiteNotifyMarqueeUpdate = "fcSiteNotifyMarquee/update",
    fcSiteNotifyMarqueeDelete = "fcSiteNotifyMarquee/delete",
    fcSiteNotifyMarqueeFindPage = "fcSiteNotifyMarquee/findPage",

    /**场馆图片 */
    fcVenueImgFindByKey = "fcVenueImg/findByKey",
}


declare global {
    interface requsetDataType {
        [gameManageApi.fcMerchantVenueFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            venue_code?: string;//	场馆code
            game_type?: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            merchant_code?: string;//	商户code
        };
        [gameManageApi.fcMerchantVenueFindByKey]: {
            venue_code?: string;//	场馆code
            game_type?: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            merchant_code?: string;//	商户code
        };
        [gameManageApi.fcMerchantVenueSave]: {
            venue_id: string;//	场馆id
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            status: number;//	1:正常 2:下线 3: 维护
            config_id?: string;//	三方场馆配置json格式
            config_alias?: string;//	线路别名
            currency?: string;//	币种
            venue_fee_rate: number;//	场馆费率
            in_venue_code: number;//	钱包转入状态 0 正常 1 维护
            out_venue_code: number;//	钱包转入状态 0 正常 1 维护
            game_type: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            img_icon?: string;//	图片icon
            img_bar: string;//	导航栏图片
            maintain_start?: string;//	维护开始时间
            maintain_end?: string;//	维护结束时间
            describe?: string;//	描述备注
            merchant_code: string;//	商户code
            game_type_img: {
                game_type: string;//	场馆类型
                img_icon?: string;//	场馆图片路径
                img_bar?: string;//	场馆导航栏图片路径
                link_icon?: string;//	场馆图片链接
                link_bar?: string;//	场馆导航栏图片链接
            }[];
        };
        [gameManageApi.fcMerchantVenueUpdate]: {
            id: string;//	id
            venue_id: string;//	场馆id
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            status: number;//	1: 正常 2: 下线 3: 维护
            config_id?: string;//	三方场馆配置json格式
            config_alias?: string;//	线路别名
            currency?: string;//	币种
            venue_fee_rate: number;//	场馆费率
            in_venue_code: number;//	钱包转入状态 0 正常 1 维护
            out_venue_code: number;//	钱包转入状态 0 正常 1 维护
            game_type: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            img_icon?: string;//	图片icon
            img_bar: string;//	导航栏图片
            maintain_start?: string;//	维护开始时间
            maintain_end?: string;//	维护结束时间
            describe?: string;//	描述备注
            merchant_code: string;//	商户code
            game_type_img: {
                game_type: string;//	场馆类型
                img_icon?: string;//	场馆图片路径
                img_bar?: string;//	场馆导航栏图片路径
                link_icon?: string;//	场馆图片链接
                link_bar?: string;//	场馆导航栏图片链接
            }[];
        };
        [gameManageApi.fcMerchantVenueDelete]: {
            id: string;// 场馆id
        };
        [gameManageApi.fcMerchantFindPage]: {
            current?: number;//第几页
            pageSize?: number;//每页显示数目
            merchant_name?: string;//	包网商户名称
            merchant_code?: string;//包网商户code
            status?: number;//	状态 1:开启 2: 关闭
        };
        [gameManageApi.fcMerchantFindByKey]: {
            merchant_name?: string;//	包网商户名称
            merchant_code?: string;//包网商户code
            status?: number;//状态 1:开启 2:关闭
        };
        [gameManageApi.fcMerchantSave]: {
            merchant_name: string;//包网商户名称
            merchant_code: string;//包网商户code
            status: number;//状态 1:开启 2: 关闭
            logo?: string;//log
            prefix: string;//前缀
        };
        [gameManageApi.fcMerchantUpdate]: {
            id?: string;//id
            merchant_name: string;//包网商户名称
            merchant_code: string;//包网商户code
            status: number;//状态 1:开启 2: 关闭
            logo?: string;//log
            prefix: string;//前缀
        };
        [gameManageApi.fcMerchantDelete]: {
            id: string;//id
        };
        [gameManageApi.fcVenueFindPage]: {
            current?: number;//第几页
            pageSize?: number;//每页显示数目
            id?: string;//id
            venue_name?: string;//场馆名称
            venue_code?: string;//场馆code
            status?: number;//状态 1:上线 2: 下线
            create_time?: string;//创建时间
            update_time?: string;//修改时间
        };
        [gameManageApi.fcVenueFindByKey]: {
            id?: string;//id
            venue_name?: string;//场馆名称
            venue_code?: string;//场馆code
            status?: number;//状态 1:上线 2: 下线
        };
        [gameManageApi.fcVenueSave]: {
            venue_name?: string;//场馆名称
            venue_code?: string;//场馆code
            venue_type?: number;//1：转账钱包 2：单一钱包
            status?: number;//状态 1:上线 2: 下线
            game_type_img: {
                game_type: string;//	场馆类型
                img_icon?: string;//	场馆图片路径
                img_bar?: string;//	场馆导航栏图片路径
                link_icon?: string;//	场馆图片链接
                link_bar?: string;//	场馆导航栏图片链接
            }[];
        };
        [gameManageApi.fcVenueUpdate]: {
            id: string;//	场馆id
            venue_name?: string;//场馆名称
            venue_code?: string;//场馆code
            venue_type?: number;//1：转账钱包 2：单一钱包
            status?: number;//状态 1:上线 2: 下线
            game_type_img: {
                game_type: string;//	场馆类型
                img_icon?: string;//	场馆图片路径
                img_bar?: string;//	场馆导航栏图片路径
                link_icon?: string;//	场馆图片链接
                link_bar?: string;//	场馆导航栏图片链接
            }[];
        };
        [gameManageApi.fcVenueDelete]: {
            id: string;//id
        };
        [gameManageApi.fcVenueGameFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            venue_name?: string;//	场馆名称
            venue_code?: string;//	场馆code
            venue_type?: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            game_name?: string;//	游戏名称
            game_name_pinyin?: string;//	游戏英文名称
            game_type?: string;//	游戏分类标识 slots: 电子 live: 真人 table: 桌游 poker: 棋牌 Slot Machines: 老虎机 fish: 捕鱼 arcade: 拱廊
            game_code?: string;//	游戏code
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
        };
        [gameManageApi.fcVenueGameFindByKey]: {
            venue_name?: string;//	场馆名称
            venue_code?: string;//	场馆code
            venue_type?: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            game_name?: string;//	游戏名称
            game_name_pinyin?: string;//	游戏英文名称
            game_code?: string;//	游戏code
            game_type?: string;//	游戏分类标识 slots: 投币 live: 真人 table: 桌游 poker: 扑克 Slot Machines: 老虎机 fish: 捕鱼 arcade: 拱廊
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
        };
        [gameManageApi.fcVenueGameSave]: {
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            venue_type: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            game_name: string;//	游戏名称
            game_name_pinyin?: string;//	游戏英文名称
            game_code: string;//	游戏code
            remark?: string;//	备注
            hot: number;//	是否热门 1: 热门 2: 不热门
            sort: number;//	排序
            status: number;//	状态 1:上线 2: 下线
            img_icon?: string;//	图片地址
            game_type: string;//	游戏分类标识 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            gtype?:number;//游戏种类
        };
        [gameManageApi.fcVenueGameUpdate]: {
            id: string;//	id
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            venue_type: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            game_name: string;//	游戏名称
            remark: string;//	备注
            game_name_pinyin: string;//	游戏英文名称
            game_code: string;//	游戏code
            hot: number;//	是否热门 1: 热门 2: 不热门
            sort: number;//	排序
            status: number;//	状态 1:上线 2: 下线
            img_icon: string;//	图片地址
            game_type: string;//	游戏分类标识 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            gtype?:number;//游戏种类
        };
        [gameManageApi.fcVenueGameDelete]: {
            id: string;//id
        };
        /**--------------------------------------- */
        /***----------------------- */
        [gameManageApi.fcSiteNotifyMarqueeSave]: {
            merchant_code: string;//	包网商户code
            status: number;//	状态 1:开启 2:关闭
            frequency: number;//	频率 单位（秒）
            content: string;//	内容
        }
        [gameManageApi.fcSiteNotifyMarqueeUpdate]: {
            id: string;//	id
            merchant_code: string;//	包网商户code
            status: number;//	状态 1:开启 2: 关闭
            frequency: number;//	频率 单位（秒）
            content: string;//	内容
        }
        [gameManageApi.fcSiteNotifyMarqueeDelete]: {
            id: string;//	id
        }
        [gameManageApi.fcSiteNotifyMarqueeFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	包网商户code
            status?: number;//	状态 1:开启 2: 关闭
        }

        [gameManageApi.fcVenueImgFindByKey]: {
            venue_code?: string;//	场馆code
            game_type?: string;//	场馆类型
            merchant_code?: string;//	商户，如果商户为空则是场馆接入数据
        }
    }

    interface responseDataType {
        [gameManageApi.fcMerchantVenueFindPage]: {
            id: string;//	id
            venue_id: string;//	场馆id
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            status: number;//	1:正常 2:下线 3:维护
            config_id: string;//	三方场馆配置json格式
            config_alias: string;//	线路别名
            currency: string;//	币种
            venue_fee_rate: number;//	场馆费率
            in_venue_code: number;//	钱包转入状态 0 正常 1 维护
            out_venue_code: number;//	钱包转入状态 0 正常 1 维护
            game_type: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            img_icon: string;//	图片icon
            img_bar: string;//	导航栏图片
            maintain_start: string;//	维护开始时间
            maintain_end: string;//	维护结束时间
            describe: string;//	描述备注
            merchant_code: string;//	商户code
        };
        [gameManageApi.fcMerchantVenueFindByKey]: {
            id: string;//	id
            venue_id: string;//	场馆id
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            status: number;//	1:正常 2:下线 3:维护
            config_id: string;//	三方场馆配置json格式
            config_alias: string;//	线路别名
            currency: string;//	币种
            venue_fee_rate: number;//	场馆费率
            in_venue_code: number;//	钱包转入状态 0 正常 1 维护
            out_venue_code: number;//	钱包转入状态 0 正常 1 维护
            game_type: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            img_icon: string;//	图片icon
            img_bar: string;//	导航栏图片
            maintain_start: string;//	维护开始时间
            maintain_end: string;//	维护结束时间
            describe: string;//	描述备注
            merchant_code: string;//	商户code
        };
        [gameManageApi.fcMerchantVenueSave]: {};
        [gameManageApi.fcMerchantVenueUpdate]: {};
        [gameManageApi.fcMerchantVenueDelete]: {};
        [gameManageApi.fcMerchantFindPage]: {
            id: string;//ID
            merchant_name: string;//包网商户名称
            merchant_code: string;//包网商户code
            agent_invite_code: number;//	包网商户官方代理
            logo: string;//log
            status: number;//	状态 1:开启 2: 关闭
            prefix: string;//前缀
        };
        [gameManageApi.fcMerchantFindByKey]: {
            id: string;//ID
            merchant_name: string;//包网商户名称
            merchant_code: string;//包网商户code
            logo: string;//log
            status: number;//状态 1:开启 2: 关闭
            prefix: string;//前缀
        };
        [gameManageApi.fcMerchantSave]: {};
        [gameManageApi.fcMerchantUpdate]: {};
        [gameManageApi.fcMerchantDelete]: {};
        [gameManageApi.fcVenueFindPage]: {
            id: string;//ID
            venue_name: string;//场馆名称
            venue_code: string;//场馆code
            status: number;//状态 1:上线 2: 下线
            venue_type: number;//1：转账钱包 2：单一钱包
            create_time: string;//创建时间
            update_time: string;//修改时间
        };
        [gameManageApi.fcVenueFindByKey]: {
            id: string;//ID
            venue_name: string;//场馆名称
            venue_code: string;//场馆code
            status: number;//状态 1:上线 2: 下线
            venue_type: number;//1：转账钱包 2：单一钱包
            create_time: string;//创建时间
            update_time: string;//修改时间
        };
        [gameManageApi.fcVenueSave]: {};
        [gameManageApi.fcVenueUpdate]: {};
        [gameManageApi.fcVenueDelete]: {};
        [gameManageApi.fcVenueGameFindPage]: {
            id: string;//	ID
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            venue_type: string;//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            game_name: string;//	游戏名称
            game_name_pinyin: string;//	游戏英文名称
            game_code: string;//	游戏code
            remark: string;//	备注
            hot: number;//	是否热门 2: 不热门 1: 热门
            sort: number;//	排序
            status: number;//	状态 1:上线 2: 下线
            img_icon: string;//	图片地址
            game_type: string;//	游戏分类标识 游戏分类标识 slots: 电子 live: 真人 table: 桌游 poker: 棋牌 Slot Machines: 老虎机 fish: 捕鱼 arcade: 拱廊
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        };
        [gameManageApi.fcVenueGameFindByKey]: {
            id: string;//	ID
            venue_name: string;//	场馆名称
            venue_code: string;//	场馆code
            venue_type: string;//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            game_name: string;//	游戏名称
            game_code: string;//	游戏code
            hot: number;//	是否热门 2: 不热门 1: 热门
            sort: number;//	排序
            status: number;//	状态 1:上线 2:下线
            img_icon: string;//	图片地址
            game_type: string;//	游戏分类标识 slots: 电子 live: 真人 table: 桌游 poker: 扑克 Slot Machines: 老虎机 fish: 捕鱼 arcade: 拱廊
            remark: string;//	备注
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        };
        [gameManageApi.fcVenueGameSave]: {};
        [gameManageApi.fcVenueGameUpdate]: {};
        [gameManageApi.fcVenueGameDelete]: {};
        /**------------------------------------*/
        /***----------------------- */
        [gameManageApi.fcSiteNotifyMarqueeSave]: {
        }
        [gameManageApi.fcSiteNotifyMarqueeUpdate]: {
        }
        [gameManageApi.fcSiteNotifyMarqueeDelete]: {
        }
        [gameManageApi.fcSiteNotifyMarqueeFindPage]: {
            id: string;//	ID
            merchant_code: string;//	包网商户code
            status: number;//	状态 1:开启 2:关闭
            frequency: number;//	频率 单位（秒）
            content: string;//	内容
        }
        [gameManageApi.fcVenueImgFindByKey]: {
            game_type: string;//	场馆类型 查看附录
            img_icon: string;//	场馆图片路径
            img_bar: string;//	场馆导航栏图片路径
            link_icon: string;//	场馆图片链接
            link_bar: string;//	场馆导航栏图片链接
        }
    }
}

type MappedResponseDataType<T extends gameManageApi> = {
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

export async function requestGameManageInfo<T extends gameManageApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });

    switch (port) {
        case gameManageApi.fcMerchantVenueFindPage:
        case gameManageApi.fcMerchantVenueFindByKey:
        case gameManageApi.fcMerchantFindPage:
        case gameManageApi.fcMerchantFindByKey:
        case gameManageApi.fcVenueFindPage:
        case gameManageApi.fcVenueFindByKey:
        case gameManageApi.fcVenueGameFindPage:
        case gameManageApi.fcVenueGameFindByKey:
        case gameManageApi.fcSiteNotifyMarqueeFindPage:
        case gameManageApi.fcVenueImgFindByKey:
            return request.get({ url: `/api/${port}`, params });
        case gameManageApi.fcMerchantVenueSave:
        case gameManageApi.fcMerchantVenueUpdate:
        case gameManageApi.fcMerchantVenueDelete:
        case gameManageApi.fcMerchantSave:
        case gameManageApi.fcMerchantUpdate:
        case gameManageApi.fcMerchantDelete:
        case gameManageApi.fcVenueSave:
        case gameManageApi.fcVenueUpdate:
        case gameManageApi.fcVenueDelete:
        case gameManageApi.fcVenueGameSave:
        case gameManageApi.fcVenueGameUpdate:
        case gameManageApi.fcVenueGameDelete:
        case gameManageApi.fcSiteNotifyMarqueeSave:
        case gameManageApi.fcSiteNotifyMarqueeUpdate:
        case gameManageApi.fcSiteNotifyMarqueeDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}



















