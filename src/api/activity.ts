import request from "@/utils/request";

export const enum activityApi {
    /***登录日志 */
    activityUseractivityinFindPage = "activity/useractivityin/findPage",
    /**消息模板列表 */
    fcNotifyTemplateFindPage = "fcNotifyTemplate/findPage",
    /**消息模板新增 */
    fcNotifyTemplateSave = "fcNotifyTemplate/save",
    /**消息模板修改 */
    fcNotifyTemplateUpdate = "fcNotifyTemplate/update",
    /**消息模板删除 */
    fcNotifyTemplateDelete = "fcNotifyTemplate/delete",
    /**获取所有消息模板 */
    fcNotifyTemplateFindByKey = "fcNotifyTemplate/findByKey",

    /* 短消息管理 */
    /***人工/系统短消息列表短消息列表 */
    fcUserSiteMessageFindPage = "fcSiteMessage/findPage",
    fcUserSiteMessageDelete = "fcSiteMessage/delete",
    fcSiteMessageSave = "fcSiteMessage/save",
    /**邮件模板列表 */
    mailTemplateFindPage = "mailTemplate/findPage",
    mailTemplateFindByKey = "mailTemplate/findByKey",
    mailTemplateSave = "mailTemplate/save",
    mailTemplateUpdate = "mailTemplate/update",
    mailTemplateDelete = "mailTemplate/delete",
    /**系统邮件列表 */
    fcSiteMessageSystemFindPage = "fcSiteMessage/system/findPage",
    fcSiteMessageSystemSave = "fcSiteMessage/system/save",
    fcSiteMessageSystemUpdate = "fcSiteMessage/system/update",
    fcSiteMessageSystemDelete = "fcSiteMessage/system/delete",
    /***邮件列表 */
    fcSiteMessageMailFindPage = "fcSiteMessage/mail/findPage",
    fcSiteMessageMailDelete = "fcSiteMessage/mail/delete",

    /**工单列表*/
    fcCustomerOrderFindPage = "fcCustomerOrder/findPage",
    fcCustomerOrderSave = "fcCustomerOrder/save",
    fcCustomerOrderUpdateStatus = "fcCustomerOrder/update/status",
    fcWelfareManageFindByKey = "fcWelfareManage/findByKey",
    fcUserMaterialMerchant = "fcUserMaterial/merchant",
    /**公告 */
    fcBulletinFindPage = "fcBulletin/findPage",
    fcBulletinSave = "fcBulletin/save",
    fcBulletinUpdate = "fcBulletin/update",
    fcBulletinDelete = "fcBulletin/delete",
    /**新活动 */
    fcPromotionInfoFindPage = "fcPromotionInfo/findPage",
    fcPromotionInfoSave = "fcPromotionInfo/save",
    fcPromotionInfoUpdate = "fcPromotionInfo/update",
    fcPromotionInfoDelete = "fcPromotionInfo/delete",
    fcPromotionInfoUpdateStatus = "fcPromotionInfo/update/status",
    /**福利管理 */
    fcWelfareManageFindPage = "fcWelfareManage/findPage",
    fcWelfareManageUpdateFlowMultiple = "fcWelfareManage/update/flowMultiple",

    /**签到 */
    queryCheckInList = "dailyBonus/findPage",
    saveCheckIn = "dailyBonus/save",
    editCheckIn = "dailyBonus/update",
    delCheckIn = "dailyBonus/delete",

    /**任务管理 */
    dailyTaskFindPage = "dailyTask/findPage",
    dailyTaskFindByKey = "dailyTask/findByKey",
    dailyTaskSave = "dailyTask/save",
    dailyTaskUpdate = "dailyTask/update",
    dailyTaskDelete = "dailyTask/delete",
}

declare global {
    interface requsetDataType {
        [activityApi.activityUseractivityinFindPage]: {
            current?: number;//	页码
            pageSize?: number;//	页条数
            user_name: string;//	账号
            ip: string;//	IP
            startAt?: string;//	IP
            endAt?: string;//	IP
        };
        [activityApi.fcNotifyTemplateFindPage]: {
            current?: number;//	页码
            pageSize?: number;//	页条数
        };
        [activityApi.fcNotifyTemplateSave]: {
            title: string;//	标题
            template_content: string;//	模板内容
            notify_flag: string;//	类型标识
        };
        [activityApi.fcNotifyTemplateUpdate]: {
            id: string;//	id
            title: string;//	标题
            template_content: string;//	模板内容
            notify_flag: string;//	类型标识
        };
        [activityApi.fcNotifyTemplateDelete]: {
            id: string;//	id
        };
        [activityApi.fcNotifyTemplateFindByKey]: {
            notify_flag?: string;//	分类标识
        };
        /**------------------------------------ */
        [activityApi.fcCustomerOrderFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            id?: string;//	id，工单编号
            bonus_type?: number;//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动6 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
            user_id?: string;//	用户id
            remark?: string;//	备注搜索
            create_by?: string;//	创建人
            update_by?: string;//	解决人
            status?: number;//	状态 1:待处理 2：拒绝 3：解决
            startAt?: string;//	提交开始时间
            endAt?: string;//	提交结束时间
            last_startAt?: string;//	解决开始时间
            last_endAt?: string;//	解决结束时间
            merchant_code?: string;//	商户code
        }
        [activityApi.fcCustomerOrderSave]: {
            bonus_type: number;//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动6 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
            title: string;//	工单类型名称
            user_id: string;//	用户id
            amount: number;//	发放金额
            flow_multiple: number;//	流水倍数
            remark?: string;//	备注
            merchant_code: string;//	商户code
        }
        [activityApi.fcCustomerOrderUpdateStatus]: {
            id: string;//	工单id
            status: number;//	状态 1:待处理 2：拒绝 3：解决
            solve_remark: string;//	解决备注
        }
        [activityApi.fcWelfareManageFindByKey]: {

        }
        [activityApi.fcUserMaterialMerchant]: {
            user_id: string;//	用户ID
        }
        [activityApi.fcBulletinFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            bulletin_type?: number;//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
            merchant_code?: string;//	商户code
        }
        [activityApi.fcBulletinSave]: {
            title: string;//	公告名称
            content: string;//	公告内容
            sort: number;//	排序，默认从大到小
            is_display: number;//	是否显示 1:显示 2: 不显示
            bulletin_type: number;//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
            content_type: number;//	内容类型 1:文字 2:图片 3: 文字 + 图片
            bulletin_img: string;//	公告图片
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            merchant_code: string;//	商户code
        }
        [activityApi.fcBulletinUpdate]: {
            id: string;//	id
            title: string;//	公告名称
            content: string;//	公告内容
            sort: number;//	排序，默认从大到小
            is_display: number;//	是否显示 1:显示 2: 不显示
            bulletin_type: number;//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
            content_type: number;//	内容类型 1:文字 2:图片 3: 文字 + 图片
            bulletin_img: string;//	公告图片
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            merchant_code: string;//	商户code
        }
        [activityApi.fcBulletinDelete]: {
            id: string;//	id
        }
        [activityApi.fcPromotionInfoFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            promotion_type?: number;//	活动类型 1热门活动 2新会员专属 3电子活动 4棋牌活动 5捕鱼活动 6安装引导
            status?: number;//	活动状态 1:开启 2: 关闭
            title?: string;//	活动名称，模糊查询
            startAt?: string;//	活动开始时间
            endAt?: string;//	活动结束时间
            merchant_code?: string;//	商户名称
        }
        [activityApi.fcPromotionInfoSave]: {
            title: string;//	活动名称，模糊查询
            content: string;//	活动内容
            promotion_type: number;//	活动类型 1热门活动 2新会员专属 3电子活动 4棋牌活动 5捕鱼活动 6安装引导
            status: number;//	活动状态 1:开启 2: 关闭
            promotion_img?: string;//	活动图片
            h5_img?: string;//	h5图片
            link?: string;//	web跳转链接
            h5_link?: string;//	h5跳转链接
            sort: number;//	排序，默认从大到小
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            merchant_code: string;//	商户code
        }
        [activityApi.fcPromotionInfoUpdate]: {
            id: string;//	id
            title: string;//	活动名称，模糊查询
            content: string;//	活动内容
            promotion_type: number;//	活动类型 1热门活动 2新会员专属 3电子活动 4棋牌活动 5捕鱼活动 6安装引导
            status: number;//	活动状态 1:开启 2: 关闭
            promotion_img?: string;//	活动图片
            h5_img?: string;//	h5图片
            link?: string;//	web跳转链接
            h5_link?: string;//	h5跳转链接
            sort: number;//	排序，默认从大到小
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            merchant_code: string;//	商户code
            h5_content: string, //活动h5详情
            gift_style: number, //礼包样式（1 样式1；2 样式2；3 样式3）
            stage_content: string,  //阶段详情
            recharge_balance_ratio: number, //充值余额比
            balance: number, //余额
            first_recharge_amount: number,//首充金额
            bonus_amount: number,//奖励金额
            reg_start_time: string,
            reg_end_time: string,
            cycle: number,
        }
        [activityApi.fcPromotionInfoDelete]: {
            id: string;//	id
        }
        [activityApi.fcPromotionInfoUpdateStatus]: {
            id: string;//	id
            status: number;//	活动状态 1:开启 2:关闭
        }
        /**----------------------- */
        [activityApi.fcSiteMessageSave]: {
            title: string;//	标题
            content: string;//	内容
            msg_id_type: number;//	消息 id 类型, 1: 人工全局消息，2:模板消息id
            msg_type: number;//	消息类型 1 普通信息 2 赛事 3 充值 4提款 5 红利
            notify_type: number;//	通知类型 1 全局消息 2 部分通知
            user_ids?: string;//	user_id 多个用, 隔开
            merchant_code?: string;//	商户号
        };
        [activityApi.mailTemplateFindPage]: {
            title?: string;//	标题
        }
        [activityApi.mailTemplateFindByKey]: {
            title?: string;//	标题
        }
        [activityApi.mailTemplateSave]: {
            title: string;//	模板标题
            content: string;//	模板内容
        }
        [activityApi.mailTemplateUpdate]: {
            id: string;
            title: string;//	模板标题
            content: string;//	模板内容
        }
        [activityApi.mailTemplateDelete]: {
            id: string;
        }
        [activityApi.fcUserSiteMessageDelete]: {
            id: string;//	id
        };
        [activityApi.fcUserSiteMessageFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            msg_id_type?: number;//	消息id类型, 1: 人工发送全局信息 2: 模板信息
            merchant_code?: string;//	商户code
            startAt?: string;//	开始时间
            endAt?: string;//	结束时间
        }
        [activityApi.fcWelfareManageFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            bonus_type?: string;//	交易类型标志, cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
            merchant_code?: string;//	商户code
        }
        [activityApi.fcWelfareManageUpdateFlowMultiple]: {
            id: string;//	id
            bonus_type: string;//	交易类型标志, cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
            flow_multiple: number;
        }

        [activityApi.queryCheckInList]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	商户名
        }
        [activityApi.saveCheckIn]: {
            merchant_code: string;//	商户名
            bonus: string;
        }
        [activityApi.editCheckIn]: {
            id: string;
            merchant_code: string;//	
            bonus: string;
        }
        [activityApi.delCheckIn]: {
            id: string;
        }
        [activityApi.dailyTaskFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            merchant_code?: string;//	商户code
            name?: string;//	任务名称
            status?: number;//	任务状态（1 进行中；2 已结束）
            startAt?: string;//	任务开始时间
            endAt?: string;//	任务结束时间
            groupid?: string;//	任务分组id
        }
        [activityApi.dailyTaskFindByKey]: {
            merchant_code?: string;//	商户code
            name?: string;//	任务名称
            status?: number;//	任务状态（1 进行中；2 已结束）
            startAt?: string;//	任务开始时间
            endAt?: string;//	任务结束时间
        }
        [activityApi.dailyTaskSave]: {
            merchant_code: string;//	商户code
            type: number;//	任务大类（1 每日任务；2 充值任务；3 电子任务；4 棋牌任务；5 捕鱼任务；6 体育任务）
            subtype: number;//	任务目标（1 累计充值；2 累计投注；3 累计亏损；4 累计盈利）
            name: string;//	任务名称
            sort: number;//	排序
            intro: string;//	任务简介
            detail: string;//	任务详情
            amount: number;//	任务额度
            bonus_amount: number;//	奖励额度
            game_type?: string;//	参与游戏
            venue_code?: string;//	参与厂商
            channel_code?: string;//	充值渠道
            start_at?: string;//	任务开始时间（注：当非必填时前端该字段默认请设置为null）
            end_at?: string;//	任务结束时间（注：当非必填时该字段前端默认请设置为null）
            status: number;//	状态（1 进行中；2 已结束）
            include_game_codes?: string;//	包含游戏
            exclude_game_codes?: string;//	屏蔽游戏
            cycle: number;//	周期（0 永久；1 自然日；2 自然周；3 自然月）
            multilist: {
                id?: string,
                sort?: number,//排序
                amount?: number,//任务额度
                bonus_amount?: number,//奖励额度
            }[];
        }
        [activityApi.dailyTaskUpdate]: {
            id: string;//	ID
            merchant_code: string;//	商户code
            type: number;//	任务大类（1 每日任务；2 充值任务；3 电子任务；4 棋牌任务；5 捕鱼任务；6 体育任务）
            subtype: number;//	任务目标（1 累计充值；2 累计投注；3 累计亏损；4 累计盈利）
            name: string;//	任务名称
            sort: number;//	排序
            intro: string;//	任务简介
            detail: string;//	任务详情
            amount: number;//	任务额度
            bonus_amount: number;//	奖励额度
            game_type?: string;//	参与游戏
            venue_code?: string;//	参与厂商
            channel_code?: string;//	充值渠道
            start_at?: string;//	任务开始时间（注：当非必填时前端该字段默认请设置为null）
            end_at?: string;//	任务结束时间（注：当非必填时该字段前端默认请设置为null）
            status: number;//	状态（1 进行中；2 已结束）
            include_game_codes?: string;//	包含游戏
            exclude_game_codes?: string;//	屏蔽游戏
            cycle: number;//	周期（0 永久；1 自然日；2 自然周；3 自然月）
            multilist: {
                id?: string,
                sort?: number,//排序
                amount?: number,//任务额度
                bonus_amount?: number,//奖励额度
            }[];
        }
        [activityApi.dailyTaskDelete]: {
            id: string;//	ID
        }
        [activityApi.fcSiteMessageSystemFindPage]: {
            type: number;//	类型（-1 全部；1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            merchant_code?: string;//	商户code
        }
        [activityApi.fcSiteMessageSystemSave]: {
            merchant_code?: string;//	商户code
            user_ids?: string;//	用户id组（逗号分隔）
            type: number;//	类型（1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            title: string;//	标题
            content: string;//	内容
            is_popup: string;//	是否弹窗（0 否；1 是）
            is_keep: string;//	是否保留（0 否；1 是）
            status: string;//	状态（0 关闭；1 开启）
        }
        [activityApi.fcSiteMessageSystemUpdate]: {
            id: string;
            merchant_code?: string;//	商户code
            user_ids?: string;//	用户id组（逗号分隔）
            type: number;//	类型（1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            title: string;//	标题
            content: string;//	内容
            is_popup: string;//	是否弹窗（0 否；1 是）
            is_keep: string;//	是否保留（0 否；1 是）
            status: string;//	状态（0 关闭；1 开启）
        }
        [activityApi.fcSiteMessageSystemDelete]: {
            id: string;
        }

        [activityApi.fcSiteMessageMailFindPage]: {
            type: number;//	类型（-1 全部； 0 人工邮件；1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            merchant_code?: string;//	商户code
            user_id?: string;
        }
        [activityApi.fcSiteMessageMailDelete]: {
            ids: string[];//	ID数组
        }
    }

    interface responseDataType {
        [activityApi.activityUseractivityinFindPage]: {
            user_name: string;// 用户名
            ip: string;// IP
            create_time: string;// 时间
        };
        [activityApi.fcNotifyTemplateFindPage]: {
            id: string;//	id
            title: string;//	标题
            template_content: string;//	模板内容
            notify_flag: string;//	类型标识
        };
        [activityApi.fcNotifyTemplateSave]: {

        };
        [activityApi.fcNotifyTemplateUpdate]: {
            groupid: number;//	用户组id，1：超级管理员；2：普通用户
        };
        [activityApi.fcNotifyTemplateDelete]: {
            groupid: number;//	用户组id，1：超级管理员；2：普通用户
        };
        [activityApi.fcNotifyTemplateFindByKey]: {
            id: string;//	id
            title: string;//	标题
            template_content: string;//	模板内容
            notify_flag: string;//	类型标识
        };
        [activityApi.fcCustomerOrderFindPage]: {
            id: string;//	id，工单编号
            user_id: string;//	用户id
            user_name: string;//	用户名字
            amount: number;//	发放金额
            flow_multiple: number;//	流水倍数
            flow_amount: number;//	所需流水
            bonus_type: number;//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动6 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
            title: string;//	工单类型名称
            remark: string;//	备注
            solve_remark: string;//	解决备注
            create_by: string;//	创建人
            update_by: string;//	解决人
            status: number;//	状态 1:待处理 2：拒绝 3：解决
            create_time: string;//	提交时间
            update_time: string;//	解决时间
            merchant_code: string;//	商户code
        }
        [activityApi.fcCustomerOrderSave]: {

        }
        [activityApi.fcCustomerOrderUpdateStatus]: {

        }
        [activityApi.fcWelfareManageFindByKey]: {
            id: string;//	id
            bonus_type: number;//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动36 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
            title: string;//	交易类型名称
            flow_multiple: number;//	流水倍数
            merchant_code: string;//	商户code
        }
        [activityApi.fcUserMaterialMerchant]: {
            merchant_code: string;//	商户码
            merchant_name: string;//	商户名
        }
        [activityApi.fcBulletinFindPage]: {
            id: string;//	id
            title: string;//	公告名称
            content: string;//	公告内容
            sort: number;//	排序，默认从大到小
            is_display: number;//	是否显示 1:显示 2: 不显示
            bulletin_type: number;//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
            content_type: number;//	内容类型 1:文字 2:图片 3: 文字 + 图片
            bulletin_img: string;//	公告图片
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_by: string;//	创建人
            update_by: string;//	修改人
            create_time: string;//	创建时间
            update_time: string;//	修改时间
            merchant_code: string;//	商户code

        }
        [activityApi.fcBulletinSave]: {

        }
        [activityApi.fcBulletinUpdate]: {

        }
        [activityApi.fcBulletinDelete]: {

        }
        /***---- */
        [activityApi.mailTemplateFindPage]: {
            id: string;//	组ID
            title: string;//	模板标题
            content: string;//	模板内容
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [activityApi.mailTemplateFindByKey]: {
            id: string;//	组ID
            title: string;//	模板标题
            content: string;//	模板内容
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [activityApi.mailTemplateSave]: {}
        [activityApi.mailTemplateUpdate]: {}
        [activityApi.mailTemplateDelete]: {}
        /**--------------------- */
        [activityApi.fcPromotionInfoFindPage]: {
            id: string;//	id
            title: string;//	活动名称
            content: string;//	活动内容
            promotion_img: string;//	活动图片
            h5_img: string;//	h5图片
            link: string;//	web跳转链接
            h5_link: string;//	h5跳转链接
            sort: number;//	排序，默认从大到小
            promotion_type: number;//活动类型 1热门活动 2新会员专属 3电子活动 4棋牌活动 5捕鱼活动 6安装引导
            status: number;//	活动状态 1:开启 2: 关闭
            start_time: string;//	活动开始时间
            end_time: string;//	活动结束时间
            create_time: string;//	创建时间
            update_time: string;//	修改时间
            create_by: string;//	创建人
            update_by: string;//	修改人
            merchant_code: string;//	商户code
        }
        [activityApi.fcPromotionInfoSave]: {}
        [activityApi.fcPromotionInfoUpdate]: {}
        [activityApi.fcPromotionInfoDelete]: {}
        [activityApi.fcPromotionInfoUpdateStatus]: {}

        /**---------------------- */
        [activityApi.fcSiteMessageSave]: {

        };
        [activityApi.fcUserSiteMessageDelete]: {

        };
        [activityApi.fcUserSiteMessageFindPage]: {
            id: string;//	id
            user_id: string;//	用户id
            user_name: string;//	用户名
            title: string;//	标题
            content: string;//	内容
            msg_id_type: number;//	消息id类型, 1:人工发送全局信息 2: 模板信息
            msg_type: number;//	消息类型 1 普通信息 2 赛事 3 充值 4提款 5 红利
            read_status: number;//	已读状态, 1: 未读, 2: 已读
            del_status: number;//	删除状态, 1: 未删除, 2: 已删除
            create_time: string;//	创建时间
            create_by: string;//	创建人
            merchant_code: string;//	商户code
            update_time: string;//	修改时间
            update_by: string;//	修改人
        }
        [activityApi.fcWelfareManageFindPage]: {
            id: string;//	id
            bonus_type: string;//	交易类型, cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
            title: string;//	交易类型名称 cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
            flow_multiple: number;//	流水倍数
            merchant_code: string;//	商户code
        }
        [activityApi.fcWelfareManageUpdateFlowMultiple]: {}
        [activityApi.queryCheckInList]: {
            id: string;
            merchant_code: string;
            bonus: string;
        }
        [activityApi.editCheckIn]: {}
        [activityApi.saveCheckIn]: {}
        [activityApi.delCheckIn]: {}

        [activityApi.dailyTaskFindPage]: {
            id: string;//	组ID
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            type: number;//	任务大类（1 每日任务；2 充值任务；3 电子任务；4 棋牌任务；5 捕鱼任务；6 体育任务）
            subtype: number;//	任务目标（1 累计充值；2 累计投注；3 累计亏损；4 累计盈利）
            name: string;//	任务名称
            sort: number;//	排序
            intro: string;//	任务简介
            detail: string;//	任务详情
            amount: number;//	任务额度
            bonus_amount: number;//	奖励额度
            game_type: string;//	参与游戏
            venue_code: string;//	参与厂商
            channel_code: string;//	充值渠道
            start_at: string;//	任务开始时间
            end_at: string;//	任务结束时间
            create_time: string;//	创建时间
            create_by: string;//	创建者
            update_time: string;//	修改时间
            update_by: string;//	更新者
            status: number;//	状态（1 进行中；2 已结束）
            include_game_codes: string;//	包含游戏
            exclude_game_codes: string;//	屏蔽游戏
            cycle: number;//	周期（0 永久；1 自然日；2 自然周；3 自然月）
            multilist?: {
                id?: string,
                sort?: number,//排序
                amount?: number,//任务额度
                bonus_amount?: number,//奖励额度
            }[];
        }
        [activityApi.dailyTaskFindByKey]: {
            id: string;//	组ID
            merchant_code: string;//	商户code
            merchant_name: string;//	商户名称
            type: number;//	任务大类（1 每日任务；2 充值任务；3 电子任务；4 棋牌任务；5 捕鱼任务；6 体育任务）
            subtype: number;//	任务目标（1 累计充值；2 累计投注；3 累计亏损；4 累计盈利）
            name: string;//	任务名称
            sort: number;//	排序
            intro: string;//	任务简介
            detail: string;//	任务详情
            amount: number;//	任务额度
            bonus_amount: number;//	奖励额度
            game_type: string;//	参与游戏
            venue_code: string;//	参与厂商
            channel_code: string;//	充值渠道
            start_at: string;//	任务开始时间
            end_at: string;//	任务结束时间
            create_time: string;//	创建时间
            create_by: string;//	创建者
            update_time: string;//	修改时间
            update_by: string;//	更新者
            status: number;//	状态（1 进行中；2 已结束）
            include_game_codes: string;//	包含游戏
            exclude_game_codes: string;//	屏蔽游戏
            cycle: number;//	周期（0 永久；1 自然日；2 自然周；3 自然月）
        }
        [activityApi.dailyTaskSave]: {}
        [activityApi.dailyTaskUpdate]: {}
        [activityApi.dailyTaskDelete]: {}
        /**------------------------ */
        [activityApi.fcSiteMessageSystemFindPage]: {
            id: string;//	组ID
            merchant_code: string;//	商户code
            user_ids: string;//	发送玩家ID （逗号隔开例如：800000202, 800000203）
            type: number;//	类型 （1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            title: string;//	标题
            content: string;//	内容
            is_popup: number;//	是否弹窗（0 否；1 是）
            is_keep: number;//	是否保留（0 否；1 是）
            create_time: string;//	创建时间
            update_time: string;//	修改时间
            status: number;//	状态（0 关闭；1 开启）
        }
        [activityApi.fcSiteMessageSystemSave]: {}
        [activityApi.fcSiteMessageSystemUpdate]: {}
        [activityApi.fcSiteMessageSystemDelete]: {}

        [activityApi.fcSiteMessageMailFindPage]: {
            id: string;//	组ID
            merchant_code: string;//	商户code
            user_id: string;//	用户ID
            type: number;//	类型 （0 人工邮件; 1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
            title: string;//	标题
            content: string;//	内容
            create_time: string;//	创建时间
            status: number;//	状态（1 已发送）
        }
        [activityApi.fcSiteMessageMailDelete]: {}

    }
}

type MappedResponseDataType<T extends activityApi> = {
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

export async function requestGameManageInfo<T extends activityApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case activityApi.activityUseractivityinFindPage:
        case activityApi.fcNotifyTemplateFindPage:
        case activityApi.fcNotifyTemplateFindByKey:
        case activityApi.fcCustomerOrderFindPage:
        case activityApi.fcWelfareManageFindByKey:
        case activityApi.fcBulletinFindPage:
        case activityApi.fcPromotionInfoFindPage:
        case activityApi.fcUserSiteMessageFindPage:
        case activityApi.fcWelfareManageFindPage:
        case activityApi.queryCheckInList:
        case activityApi.dailyTaskFindPage:
        case activityApi.dailyTaskFindByKey:
        case activityApi.mailTemplateFindPage:
        case activityApi.mailTemplateFindByKey:
        case activityApi.fcUserMaterialMerchant:
        case activityApi.fcSiteMessageSystemFindPage:
        case activityApi.fcSiteMessageMailFindPage:
            return request.get({ url: `/api/${port}`, params });
        case activityApi.fcNotifyTemplateSave:
        case activityApi.fcNotifyTemplateUpdate:
        case activityApi.fcNotifyTemplateDelete:
        case activityApi.fcCustomerOrderSave:
        case activityApi.fcCustomerOrderUpdateStatus:
        case activityApi.fcBulletinSave:
        case activityApi.fcBulletinUpdate:
        case activityApi.fcBulletinDelete:
        case activityApi.fcPromotionInfoSave:
        case activityApi.fcPromotionInfoUpdate:
        case activityApi.fcPromotionInfoDelete:
        case activityApi.fcPromotionInfoUpdateStatus:
        case activityApi.fcUserSiteMessageDelete:
        case activityApi.fcSiteMessageSave:
        case activityApi.fcWelfareManageUpdateFlowMultiple:
        case activityApi.editCheckIn:
        case activityApi.saveCheckIn:
        case activityApi.delCheckIn:
        case activityApi.dailyTaskSave:
        case activityApi.dailyTaskUpdate:
        case activityApi.dailyTaskDelete:
        case activityApi.mailTemplateSave:
        case activityApi.mailTemplateUpdate:
        case activityApi.mailTemplateDelete:
        case activityApi.fcSiteMessageSystemSave:
        case activityApi.fcSiteMessageSystemUpdate:
        case activityApi.fcSiteMessageSystemDelete:
        case activityApi.fcSiteMessageMailDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
