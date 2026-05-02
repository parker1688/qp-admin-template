import request from "@/utils/request";

export const enum domainApi {
    /***客服域名管理 */
    fcCustomerLinkFindPage = "fcCustomerLink/findPage",
    fcCustomerLinkSave = "fcCustomerLink/save",
    fcCustomerLinkUpdate = "fcCustomerLink/update",
    fcCustomerLinkDelete = "fcCustomerLink/delete",

    /**商户域名管理 */
    fcMerchantLinkFindPage = "fcMerchantLink/findPage",
    fcMerchantLinkSave = "fcMerchantLink/save",
    fcMerchantLinkUpdate = "fcMerchantLink/update",
    fcMerchantLinkDelete = "fcMerchantLink/delete",
}

declare global {
    interface requsetDataType {
        [domainApi.fcCustomerLinkFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            name?: string;//	客服
            merchant_code?: string;//	商户code
        }
        [domainApi.fcCustomerLinkSave]: {
            link: string;//	网址
            status: number;//	状态：1正常 2禁止
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            name: string;//	名字
        }
        [domainApi.fcCustomerLinkUpdate]: {
            id: string;//	id
            link: string;//	网址
            status: number;//	状态：1正常 2禁止
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            name: string;//	名字
        }
        [domainApi.fcCustomerLinkDelete]: {
            id: string;//	id
        }

        [domainApi.fcMerchantLinkFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            alias?: string;//	别名
            merchant_code?: string;//	商户code
            link?: string;//	网址
        }
        [domainApi.fcMerchantLinkSave]: {
            alias: string;//	别名
            link: string;//	网址
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            logo_img: string;//	logo图片
            banner_img: string;//	banner图片
        }
        [domainApi.fcMerchantLinkUpdate]: {
            id: string;//	id
            alias: string;//	别名
            link: string;//	网址
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            logo_img: string;//	logo图片
            banner_img: string;//	banner图片
        }
        [domainApi.fcMerchantLinkDelete]: {
            id: string;//	id
        }
    }

    interface responseDataType {
        [domainApi.fcCustomerLinkFindPage]: {
            id: string;//	id
            name: string;//	名称
            link: string;//	网址
            status: number;//	状态1:正常 2：禁止
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
        }
        [domainApi.fcCustomerLinkSave]: {}
        [domainApi.fcCustomerLinkUpdate]: {}
        [domainApi.fcCustomerLinkDelete]: {}

        [domainApi.fcMerchantLinkFindPage]: {
            id: string;//	id
            alias: string;//	别名
            link: string;//	网址
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
        }
        [domainApi.fcMerchantLinkSave]: {}
        [domainApi.fcMerchantLinkUpdate]: {}
        [domainApi.fcMerchantLinkDelete]: {}

    }
}

type MappedResponseDataType<T extends domainApi> = {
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

export async function requestGameManageInfo<T extends domainApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case domainApi.fcCustomerLinkFindPage:
        case domainApi.fcMerchantLinkFindPage:
            return request.get({ url: `/api/${port}`, params });
        case domainApi.fcCustomerLinkSave:
        case domainApi.fcCustomerLinkUpdate:
        case domainApi.fcCustomerLinkDelete:
        case domainApi.fcMerchantLinkSave:
        case domainApi.fcMerchantLinkUpdate:
        case domainApi.fcMerchantLinkDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
