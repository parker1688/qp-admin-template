import request from "@/utils/request";

export const enum siteLinkApi {
    fcSiteLinkFindPage = "fcSiteLink/findPage",
    fcSiteLinkSave = "fcSiteLink/save",
    fcSiteLinkUpdate = "fcSiteLink/update",
    fcSiteLinkDelete = "fcSiteLink/delete",
}

declare global {
    interface requsetDataType {
        [siteLinkApi.fcSiteLinkFindPage]: {
            current?: number;
            pageSize?: number;
            app_key?: string;
            merchant_code?: string;
        };
        [siteLinkApi.fcSiteLinkSave]: {
            app_key: string;
            app_link: string;
            content?: string;
            content_detail?: string;
            img_link?: string;
            download_link?: string;
            merchant_code: string;
        };
        [siteLinkApi.fcSiteLinkUpdate]: {
            id: string;
            app_key: string;
            app_link: string;
            content?: string;
            content_detail?: string;
            img_link?: string;
            download_link?: string;
            merchant_code?: string;
        };
        [siteLinkApi.fcSiteLinkDelete]: {
            id: string;
        };
    }

    interface responseDataType {
        [siteLinkApi.fcSiteLinkFindPage]: {
            id: string;
            app_key: string;
            app_link: string;
            content: string;
            content_detail: string;
            img_link: string;
            download_link: string;
            merchant_code: string;
            create_time: string;
            create_by: string;
            update_time: string;
            update_by: string;
        };
        [siteLinkApi.fcSiteLinkSave]: {};
        [siteLinkApi.fcSiteLinkUpdate]: {};
        [siteLinkApi.fcSiteLinkDelete]: {};
    }
}

type MappedResponseDataType<T extends siteLinkApi> = {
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

export async function requestSiteLinkInfo<T extends siteLinkApi>(
    port: T,
    data: requsetDataType[T]
): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== "") {
            params[key] = data[key];
        }
    });
    switch (port) {
        case siteLinkApi.fcSiteLinkFindPage:
            return request.get({ url: `/api/${port}`, params });
        case siteLinkApi.fcSiteLinkSave:
        case siteLinkApi.fcSiteLinkUpdate:
        case siteLinkApi.fcSiteLinkDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
