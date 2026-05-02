import request from "@/utils/request";

export const enum proxyApi {
    fcAgentFindPage = "fcAgent/findPage",
    fcAgentSave = "fcAgent/save",
    fcAgentUpdate = "fcAgent/update",
    fcAgentDelete = "fcAgent/delete",

    fcAgentDomainFindPage = "fcAgentDomain/findPage",
    fcAgentDomainSave = "fcAgentDomain/save",
    fcAgentDomainUpdate = "fcAgentDomain/update",
    fcAgentDomainDelete = "fcAgentDomain/delete",

    fcAgentDomainTypeOptions = "fcAgentDomain/type/options",
}

declare global {
    interface requsetDataType {
        [proxyApi.fcAgentFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	包网商户code
            status?: number;//	状态 1:开启 2: 关闭
            invite_code?: number;//	推广码
        }
        [proxyApi.fcAgentSave]: {
            num: number;//	数量
            status?: number;//	状态：1正常 2禁止
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
        }
        [proxyApi.fcAgentUpdate]: {
            id: string;//	id
            invite_code: number;//	推广码
            status: number;//	状态：1正常 2禁止
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
        }
        [proxyApi.fcAgentDelete]: {
            id: string;//	id
        }

        /**----------------- */
        [proxyApi.fcAgentDomainFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	包网商户code
            status?: number;//	状态 1:开启 2: 关闭
            invite_code?: number;//	推广码
            short_link?: string;//	域名
            type?: number;//	类型（1 官网 2 推广）
        }
        [proxyApi.fcAgentDomainSave]: {
            agent_id: string;//	代理id
            invite_code: number;//	推广码
            status: number;//	状态：1正常 2禁止
            domain: string;//	代理专属域名
            short_link: string;//	域名短码
            jump_link: string;//	跳转后域名
            type?: number;//	类型（1 官网 2 推广）
            customer_link: string;//	客服链接
            ios_link: string;//	ios链接
            android_link: string;//	安卓链接
            banner_img: string;//	banner图
            logo_img: string;//	logo图
            merchant_code: string;//	商户code
            android_link2: string;
            ios_link2: string;
        }
        [proxyApi.fcAgentDomainUpdate]: {
            id: string;//	id
            agent_id: string;//	代理id
            invite_code: number;//	推广码
            status: number;//	状态：1正常 2禁止
            domain: any;//	代理专属域名
            short_link: string;//	域名短码
            jump_link: any;//	跳转后域名
            type?: number;//	类型（1 官网 2 推广）
            customer_link: string;//	客服链接
            ios_link: string;//	ios链接
            android_link: string;//	安卓链接
            banner_img: string;//	banner图
            logo_img: string;//	logo图
            merchant_code: string;//	商户code
            android_link2: string;
            ios_link2: string;
        }
        [proxyApi.fcAgentDomainDelete]: {
            id: string;//	id
        }
        [proxyApi.fcAgentDomainTypeOptions]: {
            type: number;//	类型（1 官网 2 推广）
            merchant_code: string;//	商户码
            current: number;//	第几页
            pageSize: number;//	每页显示数目
        }
    }

    interface responseDataType {
        [proxyApi.fcAgentFindPage]: {
            id: string;//	id
            agent_name: string;//	代理名称
            invite_code: number;//	推广码
            update_by: string;//	创建人
            create_time: string;//	创时间
            status: string;//	状态：1正常 2关闭
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
        }
        [proxyApi.fcAgentSave]: {}
        [proxyApi.fcAgentUpdate]: {}
        [proxyApi.fcAgentDelete]: {}
        /***-------- */
        [proxyApi.fcAgentDomainFindPage]: {
            id: string;//	id
            agent_name: string;//	代理名称
            invite_code: number;//	推广码
            update_by: string;//	创建人
            create_time: string;//	创时间
            status: string;//	状态：1正常 2关闭
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            domain: string;//	域名
            short_link: string;//	域名短码
            jump_link: string;//	跳转后域名
            type: number;//	类型（1 官网 2 推广）
            customer_link: string;//	客服链接
            ios_link: string;//	ios链接
            android_link: string;//	安卓链接
            banner_img: string;//	banner图
            logo_img: string;//	log图
            agent_id: string;///
            android_link2: string;
            ios_link2: string;
        }
        [proxyApi.fcAgentDomainSave]: {}
        [proxyApi.fcAgentDomainUpdate]: {}
        [proxyApi.fcAgentDomainDelete]: {}
        [proxyApi.fcAgentDomainTypeOptions]: {
            id: number;//	ID（当type为1时值为代理码，为2时值为推广码）
            customer_link: string;//	客服链接
        }
    }
}

type MappedResponseDataType<T extends proxyApi> = {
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

export async function requestGameManageInfo<T extends proxyApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case proxyApi.fcAgentFindPage:
        case proxyApi.fcAgentDomainFindPage:
        case proxyApi.fcAgentDomainTypeOptions:
            return request.get({ url: `/api/${port}`, params });
        case proxyApi.fcAgentSave:
        case proxyApi.fcAgentUpdate:
        case proxyApi.fcAgentDelete:
        case proxyApi.fcAgentDomainSave:
        case proxyApi.fcAgentDomainUpdate:
        case proxyApi.fcAgentDomainDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}

