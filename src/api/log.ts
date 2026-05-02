import request from "@/utils/request";

export const enum logApi {
    /***登录日志 */
    logUserLoginFindPage = "log/userLogin/findPage",
}

declare global {
    interface requsetDataType {
        [logApi.logUserLoginFindPage]: {
            current?: number;//	页码
            pageSize?: number;//	页条数
            user_name: string;//	账号
            ip: string;//	IP
            startAt?: string;//	IP
            endAt?: string;//	IP
        }
    }

    interface responseDataType {
        [logApi.logUserLoginFindPage]: {
            user_name: string;// 用户名
            ip: string;// IP
            create_time: string;// 时间
        }
    }
}

type MappedResponseDataType<T extends logApi> = {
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

export async function requestGameManageInfo<T extends logApi>(port: T, params: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    switch (port) {
        case logApi.logUserLoginFindPage:
            return request.get({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
