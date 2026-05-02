import request from "@/utils/request";

export const enum statisticsApi {
    /**注单查询 */
    fcBetRecordFindPage = "fcBetRecord/findPage",
    /**未结算注单查询 */
    fcBetRecordUnsettledFindPage = "fcBetRecordUnsettled/findPage",
    /**玩家账目报表 */
    fcUserReportFindPage = "fcUserReport/findPage",
    /**场馆游戏录像回放 */
    fcBetRecordPlayback = "fcBetRecord/playback",
    /**综合报表 */
    fcComplexReportFindPage = "fcComplexReport/findPage",
    /**人工补单 */
    fcManualBetRecordManualPullRecord = "fcBetRecord/manualPullRecord",

    /**推广分组 */
    fcAgentGroupSave = "fcAgentGroup/save",
    fcAgentGroupList = "fcAgentGroup/list",
    fcAgentGroupDelete = "fcAgentGroup/delete",
    fcAgentGroupFindKey = "fcAgentGroup/findKey",

    /**推广分组表 */
    fcAgentReportFindAgentReport = "fcAgentReport/findAgentReport",
    /**推广统计详细信息 */
    fcAgentReportFindAgentReportDetail = "fcAgentReport/findAgentReportDetail",
    /**玩家分组 */
    userGroupFindPage = "userGroup/findPage",
    userGroupFindByKey = "userGroup/findByKey",
    userGroupSave = "userGroup/save",
    userGroupUpdate = "userGroup/update",
    userGroupDelete = "userGroup/delete",
    /**留存统计 */
    analysisRetentionFindByKey = "analysisRetention/findByKey",
    /**vip统计 */
    fcVipReportList = "fcVipReport/list",

    /**落地页统计 */
    fcClientLogFindByKey = "fcClientLog/findPage",
    fcClientLogSave = "fcClientLog/save",
    fcClientLogUpdate = "fcClientLog/update",
    fcClientLogStatics = "fcClientLog/statics",
}

declare global {
    interface requsetDataType {
        [statisticsApi.fcBetRecordFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            id?: string;//	主键id
            user_name?: string;//	用户名
            user_id?: string;//	用户id
            account?: string;//	场馆用户名
            player_name?: string;//	游戏用户名
            order_sn?: string;//	游戏订单号
            game_code?: string;//	游戏code码
            game_type?: string;//	游戏类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            game_name?: string;//	游戏名称
            venue_code?: string;//	场馆名称
            odds_type?: string;//	赔率类型
            merchant_code?: string;//	商户code
            startAt?: string;//	投注开始时间
            endAt?: string;//	投注结束时间
            last_startAt?: string;//	结算开始时间
            last_endAt?: string;//	结算结束时间
        };
        [statisticsApi.fcBetRecordUnsettledFindPage]: {
            id?: string;//	主键id
            user_name?: string;//	用户名
            user_id?: string;//	用户id
            account?: string;//	场馆用户名
            player_name?: string;//	游戏用户名
            order_sn?: string;//	游戏订单号
            game_code?: string;//	游戏code码
            game_type?: string;//	游戏类型
            game_name?: string;//	游戏名称
            venue_code?: string;//	场馆名称
            odds_type?: string;//	赔率类型
            merchant_code?: string;//	商户code
            startAt?: string;//	投注开始时间
            endAt?: string;//	投注结束时间
            last_startAt?: string;//	结算开始时间
            last_endAt?: string;//	结算结束时间
        }
        [statisticsApi.fcUserReportFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            user_id?: string;//	用户id
            merchant_code?: string;//	商户code
            startAt?: string;//	注册开始时间
            endAt?: string;//	注册结束时间
            group_name?: string;//	组名称
        }
        [statisticsApi.fcBetRecordPlayback]: {
            id: string;//	主键id
            venue_code: string;//	场馆名称
            table_id: string;//	牌桌号

        }
        [statisticsApi.fcComplexReportFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	商户code
            day?: string;//	日期 ： 年 - 月 - 日
        }
        [statisticsApi.fcAgentGroupSave]: {
            invite_code: number;//	推广码
            group_name: string;//	组名
            create_time: string;//	启动时间
            merchant_code: string;//	商户code
        }
        [statisticsApi.fcAgentGroupList]: {
            merchant_code?: string;//	商户code
        }
        [statisticsApi.fcAgentGroupDelete]: {
            id: string;//	Id
        }
        [statisticsApi.fcAgentGroupFindKey]: {
            id?: string;//	id
            invite_code?: number;//	推广码
            group_name?: string;//	组名
            create_time?: string;//	启动时间
        }
        [statisticsApi.fcAgentReportFindAgentReport]: {
            start_at: string;//	开始时间
            end_at: string;//	结束时间
            days: number;//	开启天数
            merchant_code?: string;//
            group_name?: string;//
        }
        [statisticsApi.fcAgentReportFindAgentReportDetail]: {
            invite_code?: number;// 	邀请码
            start_at?: string;//	注册开始时间
            end_at?: string;//	注册结束时间z
        }

        [statisticsApi.fcManualBetRecordManualPullRecord]: {
            venue_code: string;//	场馆简写：tyqp,mgqp
            create_time: string;//	开始时间，格式：”2025-05-21 20:20:00” 省略终止时间，默认是开始时间10分钟后
        }

        [statisticsApi.userGroupFindPage]: {
            merchant_code?: string;//	商户code
            group_name?: string;//	组名称
        }
        [statisticsApi.userGroupFindByKey]: {
            id?: number;//	ID
            merchant_code?: string;//	商户code
            group_name?: string;//	组名称
        }
        [statisticsApi.userGroupSave]: {
            group_name: string;//	分组名称
            data: string;//	用户id数据
            merchant_code: string;//	商户code
        }
        [statisticsApi.userGroupUpdate]: {
            id: number;//	ID
            group_name: string;//	分组名称
            data: string;//	用户id数据
            merchant_code: string;//	商户code
        }
        [statisticsApi.userGroupDelete]: {
            id: number;//	ID
        }
        [statisticsApi.analysisRetentionFindByKey]: {
            merchant_code?: string;//	商户code
            invite_code?: string;//	推广码
            startAt: string;//	开始时间
            endAt: string;//	结束时间
        }
        [statisticsApi.fcVipReportList]: {
            merchant_code: string;//	merchant_code 列表：”DV”或者”DV1,DV2”
            merchant_name: string;//	merchant_name 列表：”DV”或者”DV1,DV2”
        }
        [statisticsApi.fcClientLogFindByKey]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            startAt?: string;//	开始时间
            endAt?: string;//	结束时间
            agent_id?: number;//	推广id
            ip?: string;//	ip
            address?: string;//	省编码
            device?: string;//	平台类型：0: h5, 1: ios, 2: 安卓
            download?: string;//	是否下载：0否1是
            customer?: string;//	是否联系客服：0否1是
        }
        [statisticsApi.fcClientLogSave]: {
            agent_id: number;//	推广id
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名
            ip: string;//	ip
            address: string;//	归属地编码
            device: string;//	设备：0h5,1ios,2安卓
            download: string;//	是否下载：0否1是
            customer: string;//	是否联系客服：0否1是
            visit_time: string;//	是否联系客服：0否1是
        }
        [statisticsApi.fcClientLogUpdate]: {
            id: string;//	uuid
            agent_id: number;//	推广id
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名
            ip: string;//	ip
            address: string;//	归属地编码
            device: string;//	设备：0h5,1ios,2安卓
            download: string;//	是否下载：0否1是
            customer: string;//	是否联系客服：0否1是
            visit_time: string;//	访问时间
        }
        [statisticsApi.fcClientLogStatics]: {}
    }

    interface responseDataType {
        [statisticsApi.fcBetRecordFindPage]: {
            id: string;//	主键id
            user_id: string;//	用户id
            user_name: string;//	用户名
            account: string;//	账号
            player_name: string;//	游戏用户名
            order_sn: string;//	游戏订单号
            game_code: string;//	游戏code码
            bet_amount: number;//	投注金额
            valid_betamount: number;//	有效投注金额
            net_amount: number;//	输赢金额
            bet_time: string;//	下注时间
            settlement_time: string;//	结算时间
            third_bettime: string;//	三方下注时间
            third_settlementtime: string;//	三方结算时间
            game_type: string;// 游戏类型 类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
            game_name: string;//	游戏名称
            venue_code: string;//	场馆名称
            table_id: string;//	牌桌号
            odds_type: string;//	赔率类型
            version: string;//	版本
            create_time: string;//	创建时间
            create_by: string;//	创建人
        };
        [statisticsApi.fcBetRecordUnsettledFindPage]: {
            id: string;//	主键id
            user_id: string;//	用户id
            user_name: string;//	用户名
            account: string;//	账号
            player_name: string;//	游戏用户名
            order_sn: string;//	游戏订单号
            game_code: string;//	游戏code码
            bet_amount: number;//	投注金额
            valid_betamount: number;//	有效投注金额
            net_amount: number;//	输赢金额
            bet_time: string;//	下注时间
            settlement_time: string;//	结算时间
            third_bettime: string;//	三方下注时间
            third_settlementtime: string;//	三方结算时间
            game_type: string;//	游戏类型 类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
            game_name: string;//	游戏名称
            venue_code: string;//	场馆名称
            table_id: string;//	牌桌号
            odds_type: string;//	赔率类型
            version: string;//	版本
            create_time: string;//	创建时间
            create_by: string;//	创建人
        }
        [statisticsApi.fcUserReportFindPage]: {
            user_id: string;//	用户id
            user_name: string;//	用户名
            recharge_amount: number;//	充值累计
            withdrawal_amount: number;//	累计提现
            valid_betamount: number;//	有效投注
            win_amount: number;//	输赢累计
            promotion_amount: number;//	福利累计
            rebate_amount: number;//	累计返水
            sub_recharge_with_draw: number;//	充提差
            fd_odds: number;//	财务杀率
            bet_multiple: number;//	下注倍数
            merchant_code: string;//	商户code
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
        }
        [statisticsApi.fcBetRecordPlayback]: {
            data: string;//	录像回放 url
        }
        [statisticsApi.fcComplexReportFindPage]: {
            day: string,
            merchant_code: string,
            merchant_name: string,
            bet_win: number;//	累计输赢
            bet_amount: number;//	有效投注
            game_kill_rate: number;//	游戏杀率
            rebate_amount: number;//	累计返水
            bet_multiple: number;//	投注倍数
            register_num: number;//	注册人数
            first_deposit_num: number;//	首充值人数
            register_deposit_rate: number;//	注册充值率
            deposit_num: number;//	充值人数
            deposit_count: number;//	充值笔数
            first_deposit_amount: number;//	新户首充金额
            new_user_deposit_amount: number;//	新户充值金额
            new_user_deposit_count: number;//	新户充值笔数
            login_num: number;//	登录人数
            withdraw_num: number;//	提现人数
            bet_num: number;//	投注人数
            promotion_amount: number;//	福利汇总
            alipay_deposit_amount: number;//	支付宝充值
            wx_deposit_amount: number;//	微信充值
            bank_deposit_amount: number;//	银行卡充值
            wallet_deposit_amount: number;//	钱包充值
            num_cny_deposit_amount: number;//	数字人民币充值
            usdt_deposit_amount: number;//	USDT充值
            admin_deposit_amount: number;//	人工存款
            total_deposit_amount: number;//	充值汇总
            alipay_withdraw_amount: number;//	支付宝提现
            bank_withdraw_amount: number;//	银行卡提现
            wallet_withdraw_amount: number;//	钱包提现
            usdt_withdraw_amount: number;//	usdt提现
            total_withdraw_amount: number;//	提现汇总
            deposit_withdraw_sub_amount: number;//	充提差
            kill_rate: number;//	财务杀率
            update_time: string;//	统计时间
        }
        [statisticsApi.fcAgentGroupSave]: {}
        [statisticsApi.fcAgentGroupList]: {
            id: string;//	id
            invite_code: number;//	推广码
            group_name: string;//	组名
            create_time: string;//	启动时间
        }
        [statisticsApi.fcAgentGroupDelete]: {}
        [statisticsApi.fcAgentGroupFindKey]: {
            id: string;//	id
            invite_code: number;//	推广码
            group_name: string;//	组名
            create_time: string;//	启动时间
        }
        [statisticsApi.fcAgentReportFindAgentReport]: {
            id: string;//	id
            merchant_code: string;//商户code
            invite_code: number;//	邀请码
            group_name: string;//	推广分组名
            regist_count: number;//	注册数量
            first_pay_player_num: number;//	首冲人数
            pay_player_num: number;//	首冲人数
            first_pay_money: number;//	首冲金额
            pay_money: number;//	充值金额
            pay_count: number;//	充值笔数
            visit_count: number;//	访问次数
            download_count: number;//	下载次数
        }
        [statisticsApi.fcAgentReportFindAgentReportDetail]: {
            user_id: string;//	用户id
            invite_code: number;//	邀请码
            recharge_amount: number;//	充值累计
            withdrawal_amount: number;//	累计提现
            valid_betamount: number;//	有效投注
            win_amount: number;//	输赢累计
            promotion_amount: number;//	福利累计
            rebate_amount: number;//	累计返水
            sub_recharge_withdraw: number;//	充提差
            sumRechargeAmount: number;//	总充值累计
            sumWithdrawalAmount: number;//	总累计提现
            sumValidBetAmount: number;//	总有效投注
            sumWinAmount: number;//	总输赢累计
            sumPromotionAmount: number;//	总福利累计
            sumRebateAmount: number;//	总累计返水
        }
        [statisticsApi.fcManualBetRecordManualPullRecord]: {}

        [statisticsApi.userGroupFindPage]: {
            id: string;//	组ID
            group_name: string;//	组别名称
            data: string;//	分组内用户ID
            merchant_code: string;//	商户code
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [statisticsApi.userGroupFindByKey]: {
            id: string;//	组ID
            group_name: string;//	组别名称
            data: string;//	分组内用户ID
            merchant_code: string;//	商户code
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [statisticsApi.userGroupSave]: {}
        [statisticsApi.userGroupUpdate]: {}
        [statisticsApi.userGroupDelete]: {}
        [statisticsApi.analysisRetentionFindByKey]: {
            date: string;//	日期
            regenum: string;//	注册用户
            day2: string;//	次日留存
            day3: string;//	3日留存
            day7: string;//	7日留存
            day14: string;//	14日留存
            day30: string;//	30日留存
            day60: string;//	60日留存
            day90: string;//	90日留存
        }

        [statisticsApi.fcVipReportList]: number[];
        [statisticsApi.fcClientLogFindByKey]: {
            agent_id: number;//	推广id
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名
            ip: string;//	ip
            address: string;//	归属地编码
            device: string;//	设备：0h5, 1ios, 2安卓
            download: string;//	是否下载：0否1是
            customer: string;//	是否联系客服：0否1是
            visit_time: string;//	是否联系客服：0否1是
        }
        [statisticsApi.fcClientLogSave]: {}
        [statisticsApi.fcClientLogUpdate]: {}
        [statisticsApi.fcClientLogStatics]: {
            total_visit_count: number;//	总访问次数
            visit_count1: number;//	ios访问次数
            visit_count2: number;//	安卓访问次数
            visit_count3: number;//	其他访问次数
            total_download_count: number;//	总下载次数
            download_count1: number;//	ios下载次数
            download_count2: number;//	安卓下载次数
            customer_count: number;//	联系客服数量
        }
    }
}

type MappedResponseDataType<T extends statisticsApi> = {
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

export async function requestGameManageInfo<T extends statisticsApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case statisticsApi.fcBetRecordFindPage:
        case statisticsApi.fcUserReportFindPage:
        case statisticsApi.fcComplexReportFindPage:
        case statisticsApi.fcAgentGroupList:
        case statisticsApi.fcAgentGroupFindKey:
        case statisticsApi.userGroupFindPage:
        case statisticsApi.userGroupFindByKey:
        case statisticsApi.analysisRetentionFindByKey:
        case statisticsApi.fcBetRecordUnsettledFindPage:
        case statisticsApi.fcClientLogFindByKey:
        case statisticsApi.fcClientLogStatics:
            return request.get({ url: `/api/${port}`, params });
        case statisticsApi.fcAgentReportFindAgentReport:
        case statisticsApi.fcAgentReportFindAgentReportDetail:
        case statisticsApi.fcBetRecordPlayback:
        case statisticsApi.fcAgentGroupSave:
        case statisticsApi.fcAgentGroupDelete:
        case statisticsApi.fcManualBetRecordManualPullRecord:
        case statisticsApi.userGroupSave:
        case statisticsApi.userGroupUpdate:
        case statisticsApi.userGroupDelete:
        case statisticsApi.fcVipReportList:
        case statisticsApi.fcClientLogSave:
        case statisticsApi.fcClientLogUpdate:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}

