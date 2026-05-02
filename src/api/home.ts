import request from "@/utils/request";

export const enum homeApi {
    /**ip白名单 */
    whiteIpFindPage = "whiteIp/findPage",
    whiteIpFindByKey = "whiteIp/findByKey",
    whiteIpSave = "whiteIp/save",
    whiteIpUpdate = "whiteIp/update",
    whiteIpDelete = "whiteIp/delete",
    /**ip黑名单 */
    blacklistFindPage = "blacklist/findPage",
    blacklistFindByKey = "blacklist/findByKey",
    blacklistSave = "blacklist/save",
    blacklistUpdate = "blacklist/update",
    blacklistDelete = "blacklist/delete",
    /**数据统计 */
    fcDashboardPics = "fcDashboard/pics",
    fcDashboardHour = "fcDashboard/hour",
    fcDashboardUser = "fcDashboard/user",
}

declare global {
    interface requsetDataType {
        [homeApi.whiteIpFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            ip_addr?: string;//	ip地址
            remarks?: string;//	备注
            create_time?: string;//	创建时间
            create_by?: string;//	创建人
            update_time?: string;//	修改时间
            update_by?: string;//	修改人
        }
        [homeApi.whiteIpFindByKey]: {
            id?: string;//	id
            ip_addr?: string;//	ip地址
            remarks?: string;//	备注
            create_time?: string;//	创建时间
            create_by?: string;//	创建人
            update_time?: string;//	修改时间
            update_by?: string;//	修改人
        }
        [homeApi.whiteIpSave]: {
            ip_addr: string;//	ip地址
            remarks?: string;//	备注
            create_by?: string;//	创建人
            update_by?: string;//	修改人
        }
        [homeApi.whiteIpUpdate]: {
            id: string;//
            ip_addr: string;//	ip地址
            remarks?: string;//	备注
            create_by?: string;//	创建人
            update_by?: string;//	修改人
        }
        [homeApi.whiteIpDelete]: {
            id: string;//	id
        }
        [homeApi.blacklistFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            type: number;//	类型（1 ip；2 设备码）
            value?: string;//	查询值
        }
        [homeApi.blacklistFindByKey]: {
            type: number;//	类型（1 ip；2 设备码）
            value?: string;//	查询值
        }
        [homeApi.blacklistSave]: {
            type: number;//	类型（1 ip；2 设备码）
            value: string;//	数据值
        }
        [homeApi.blacklistUpdate]: {
            id: string;//	ID
            type: number;//	类型（1 ip；2 设备码）
            value: string;//	数据值
        }
        [homeApi.blacklistDelete]: {
            id: string;//	id
        }
        [homeApi.fcDashboardPics]: {
            merchant_code: string;//	merchant_code
            merchant_name: string;//	merchant_name
            start_time: string;//	本周期统计开始时间,格式 “2006-01-02 15:04:05”
            end_time: string;//	本周期统计结束时间,格式 “2006-01-02 15:04:05”
            pre_start_time: string;//	本周期统计开始时间,格式 “2006-01-02 15:04:05”
            pre_end_time: string;//	本周期统计结束时间,格式 “2006-01-02 15:04:05”
        }
        [homeApi.fcDashboardHour]: {
            merchant_code: string;//	merchant_code
            merchant_name: string;//	merchant_name
        }
        [homeApi.fcDashboardUser]: {
            merchant_code: string;//	merchant_code
            merchant_name: string;//	merchant_name
        }
    }

    interface responseDataType {
        [homeApi.whiteIpFindPage]: {
            id: string;//	id
            ip_addr: string;//	ip地址
            remarks: string;//	备注
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	修改时间
            update_by: string;//	修改人
        }
        [homeApi.whiteIpFindByKey]: {
            id: string;//	id
            ip_addr: string;//	ip地址
            remarks: string;//	备注
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	修改时间
            update_by: string;//	修改人
        }
        [homeApi.whiteIpSave]: {}
        [homeApi.whiteIpUpdate]: {}
        [homeApi.whiteIpDelete]: {}
        [homeApi.blacklistFindPage]: {
            id: string;//	ID
            type: number;//	类型（1 ip地址；2 设备码）
            value: string;//	数据（类型为1值为ip；类型为2值为设备码）
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [homeApi.blacklistFindByKey]: {
            id: string;//	ID
            type: number;//	类型（1 ip地址；2 设备码）
            value: string;//	数据（类型为1值为ip；类型为2值为设备码）
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [homeApi.blacklistSave]: {}
        [homeApi.blacklistUpdate]: {}
        [homeApi.blacklistDelete]: {}
        [homeApi.fcDashboardPics]: {
            add_user_num: number;//	新增用户数
            pre_add_user_num: number;//	上周期新增用户数
            login_user_count: number;//	登录用户数
            pre_login_user_count: number;//	上周期登录人数
            recharge_amount: number;//	充值人数
            pre_recharge_amount: number;//	上周期充值人数
            withdraw_amount: number;//	提现人数
            pre_withdraw_amount: number;//	上周期提现人数
            first_recharge_amount: number;//	首冲数量
            pre_first_recharge_amount: number;//	上期首冲数量
            net_amount: number;//	游戏收益
            pre_net_amount: number;//	上期游戏收益
        }
        [homeApi.fcDashboardHour]: {
            register_num: number[];//	1小时内的注册人数，从最近小时到更远，直到24小时前
        }
        [homeApi.fcDashboardUser]: {
            num1: number;//	1小时内活跃数
            num2: number;//	7天内活跃数
            num3: number;//	7天外活跃数
            num4: number;//	30天外活跃数
            total_num: number;//	总人数
        }
    }
}

type MappedResponseDataType<T extends homeApi> = {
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

export async function requestGameManageInfo<T extends homeApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {

        case homeApi.whiteIpFindPage:
        case homeApi.whiteIpFindByKey:
        case homeApi.blacklistFindPage:
        case homeApi.blacklistFindByKey:
            return request.get({ url: `/api/${port}`, params });
        case homeApi.whiteIpSave:
        case homeApi.whiteIpUpdate:
        case homeApi.whiteIpDelete:
        case homeApi.blacklistSave:
        case homeApi.blacklistUpdate:
        case homeApi.blacklistDelete:
        case homeApi.fcDashboardPics:
        case homeApi.fcDashboardHour:
        case homeApi.fcDashboardUser:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
