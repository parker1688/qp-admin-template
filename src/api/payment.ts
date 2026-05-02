import request from "@/utils/request";

export const enum paymentManageApi {
    /**支付渠道列表 */
    fcPayChannelSumFindPage = "fcPayChannelSum/findPage",
    /**新增支付渠道 */
    fcPayChannelSumSave = "fcPayChannelSum/save",
    /**支付渠道查询 */
    fcPayChannelSumFindByKey = "fcPayChannelSum/findByKey",
    /**修改支付渠道 */
    fcPayChannelSumUpdate = "fcPayChannelSum/update",
    /**删除支付渠道 */
    fcPayChannelSumDelete = "fcPayChannelSum/delete",
    /**--------------------------------------------- */
    /**包网商户支付渠道列表 */
    fcPayChannelFindPage = `fcPayChannel/findPage`,
    /**包网商户支付渠道查询 */
    fcPayChannelFindByKey = `fcPayChannel/findByKey`,
    /**包网商户支付渠道修改 */
    fcPayChannelUpdate = "fcPayChannel/update",
    /**包网商户支付渠道新增 */
    fcPayChannelSave = "fcPayChannel/save",
    /**包网商户支付渠道删除 */
    fcPayChannelDelete = "fcPayChannel/delete",
    /**--------------------------------------------- */
    /**支付通道列表 */
    fcPaymentSumFindPage = "fcPaymentSum/findPage",
    /**支付通道查询 */
    fcPaymentSumFindByKey = "fcPaymentSum/findByKey",
    /**支付通道修改 */
    fcPaymentSumUpdate = "fcPaymentSum/update",
    /**支付通道新增 */
    fcPaymentSumSave = "fcPaymentSum/save",
    /**支付通道删除 */
    fcPaymentSumDelete = "fcPaymentSum/delete",
    /**--------------------------------------------- */
    /**包网商户支付通道列表 */
    fcPaymentFindPage = `fcPayment/findPage`,
    /**包网商户支付通道查询 */
    fcPaymentFindByKey = `fcPayment/findByKey`,
    /**包网商户支付通道修改 */
    fcPaymentUpdate = "fcPayment/update",
    /**包网商户支付通道新增 */
    fcPaymentSave = "fcPayment/save",
    /**包网商户支付通道删除 */
    fcPaymentDelete = "fcPayment/delete",
    /**--------------------------------------------- */
    // fcPayListFindPage = "fcPaylist/findPage",
    // /**包网商户支付通道查询 */
    // fcPayListFindByKey = `fcPayList/findByKey`,
    // /**包网商户支付通道修改 */
    // fcPayListUpdate = "fcPayList/update",
    // /**包网商户支付通道新增 */
    // fcPayListSave = "fcPayList/save",
    // /**包网商户支付通道删除 */
    // fcPayListDelete = "fcPayList/delete",
    /**------------银行卡------ */
    fcBindBankTypeFindPage = "fcBindBankType/findPage",
    fcBindBankTypeFindByKey = "fcBindBankType/findByKey",
    fcBindBankTypeSave = "fcBindBankType/save",
    fcBindBankTypeUpdate = "fcBindBankType/update",
    fcBindBankTypeDelete = "fcBindBankType/delete",
    /***代付渠道 */
    fcPayChannelOutFindPage = "fcPayChannelOut/findPage",
    fcPayChannelOutSave = "fcPayChannelOut/save",
    fcPayChannelOutUpdate = "fcPayChannelOut/update",
    fcPayChannelOutDelete = "fcPayChannelOut/delete",
    /**代付通道 */
    fcPaymentOutFindPage = "fcPaymentOut/findPage",
    fcPaymentOutSave = "fcPaymentOut/save",
    fcPaymentOutUpdate = "fcPaymentOut/update",
    fcPaymentOutDelete = "fcPaymentOut/delete",

    /**代付图标管理 */
    fcChannelBankImgFindPage = "fcChannelBankImg/findPage",
    fcChannelBankImgSave = "fcChannelBankImg/save",
    fcChannelBankImgUpdate = "fcChannelBankImg/update",
    fcChannelBankImgDelete = "fcChannelBankImg/delete",

}
interface Iitem{
    time:number|string;
    num:number|string;
}
declare global {
    interface requsetDataType {
        [paymentManageApi.fcPayChannelSumFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_name?: string;//	支付渠道名称
            channel_type?: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status?: number;//	状态 1:正常 2: 禁止
        },
        [paymentManageApi.fcPayChannelSumSave]: {
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6:数字货币
            status: number;//	状态 1:正常 2:禁止
            sort?: number;//	值越大越靠前
            icon?: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            amount_range?: string;//	固定金额框，多个金额用,隔开
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 2 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 2 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 2 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 2 不显示
            strategy:Iitem[];
        },
        [paymentManageApi.fcPayChannelSumFindByKey]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_name?: string;//	支付渠道名称
            channel_type?: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status?: number;//	状态 1:正常 2: 禁止
        },
        [paymentManageApi.fcPayChannelSumUpdate]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6:数字货币
            status: number;//	状态 1:正常 2:禁止
            sort?: number;//	值越大越靠前
            icon?: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            amount_range?: string;//	固定金额框，多个金额用,隔开
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 2 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 2 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 2 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 2 不显示
            strategy:Iitem[];
        }
        [paymentManageApi.fcPayChannelSumDelete]: {
            id: string;//	id
        },
        /***---------------------------------------- */
        [paymentManageApi.fcPayChannelFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code?: string;//	支付渠道code
            channel_type?: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status?: number;//	状态 1:正常 2: 禁止
            merchant_code?: string;//	包网商户code
        },
        [paymentManageApi.fcPayChannelFindByKey]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code?: string;//	支付渠道code
            channel_type?: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status?: number;//	状态 1:正常 2: 禁止
            merchant_code?: string;//	包网商户code
        },
        [paymentManageApi.fcPayChannelUpdate]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status: number;//	状态 1:正常 2: 禁止
            sort?: number;//	值越大越靠前
            icon?: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            amount_range?: string;//	固定金额框，多个金额用, 隔开
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 0 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 0 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 0 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 0 不显示
            merchant_code: string;//
            strategy:Iitem[];
        },
        [paymentManageApi.fcPayChannelSave]: {
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status: number;//	状态 1:正常 2: 禁止
            sort?: number;//	值越大越靠前
            icon?: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            amount_range?: string;//	固定金额框，多个金额用, 隔开
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 0 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 0 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 0 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 0 不显示
            strategy:Iitem[];
        },
        [paymentManageApi.fcPayChannelDelete]: {
            id: string;//	id
        },
        /***---------------------------------------- */
        [paymentManageApi.fcPaymentSumFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code?: string;//	支付渠道code
            payment_code?: string;//	支付通道code
            pay_id?: string;//	通道产品ID
            status?: number;//	状态 1:正常 2: 禁止
        },
        [paymentManageApi.fcPaymentSumFindByKey]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code?: string;//	支付渠道code
            payment_code?: string;//	支付通道code
            status?: number;//	状态 1:正常 2:禁止
        },
        [paymentManageApi.fcPaymentSumUpdate]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            payment_code: string;//	支付通道code
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2:禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            fee_rate: number;//	费率
            amount_range?: string;//	固定金额框，多个金额用,隔开
            remark: string;//	备注
        },
        [paymentManageApi.fcPaymentSumDelete]: {
            id: string;//	id
        },
        [paymentManageApi.fcPaymentSumSave]: {
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            payment_code: string;//	支付通道code
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2:禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            fee_rate: number;//	费率
            amount_range?: string;//	固定金额框，多个金额用,隔开
            remark: string;//	备注
        },
        /***---------------------------------------- */
        [paymentManageApi.fcPaymentFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code: string;//	支付渠道code
            payment_code: string;//	支付通道code
            pay_id?: string;//	通道产品ID
            merchant_code: string;//	商户code
            status?: number;//	状态 1:正常 2:禁止
        },
        [paymentManageApi.fcPaymentFindByKey]: {
            channel_code: string;//	支付渠道code
            payment_code: string;//	支付通道code
            status: number;//	状态 1:正常 2: 禁止
        },
        [paymentManageApi.fcPaymentUpdate]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            payment_code: string;//	支付通道code
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            merchant_code: string;//	商户code
            fee_rate: number;//	费率
            amount_range?: string;//	固定金额框，多个金额用,隔开
            create_time?: string;//	创建时间
            create_by?: string;//	创建人
            update_time?: string;//	更新时间
            update_by?: string;//	更新人
            remark?: string;//	备注
        },
        [paymentManageApi.fcPaymentSave]: {
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            payment_code: string;//	支付通道code
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            merchant_code: string;//	商户code
            fee_rate: number;//	费率
            amount_range?: string;//	固定金额框，多个金额用,隔开
            create_time?: string;//	创建时间
            create_by?: string;//	创建人
            update_time?: string;//	更新时间
            update_by?: string;//	更新人
            remark?: string;//	备注
        },
        [paymentManageApi.fcPaymentDelete]: {
            id: string;//	id
        },
        /***---------------------------------------- */
        [paymentManageApi.fcBindBankTypeFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
        }
        [paymentManageApi.fcBindBankTypeFindByKey]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
        }
        [paymentManageApi.fcBindBankTypeSave]: {
            bank_name: string;//	银行卡名称
            bank_code: string;//	银行简码
            status: number;//	状态 1：可用，2: 不可用
            sort?: number;//	值越大越靠前
            bank_img?: string;//	图标
        }
        [paymentManageApi.fcBindBankTypeUpdate]: {
            id: string;//	id
            bank_name: string;//	银行卡名称
            bank_code: string;//	银行简码
            status: number;//	状态 1：可用，2: 不可用
            sort?: number;//	值越大越靠前
            bank_img?: string;//	图标
        }
        [paymentManageApi.fcBindBankTypeDelete]: {
            id: string;//	id
        }
        /**------------------------------------------ */
        [paymentManageApi.fcPayChannelOutFindPage]: {
            channel_name?: string;//	渠道名称
            channel_code?: string;//	渠道code
            status?: number;//	状态1:正常 2: 禁止
        }
        [paymentManageApi.fcPayChannelOutSave]: {
            channel_name: string;//	渠道名称
            channel_code: string;//	渠道code
            status: number;//	状态1:正常 2: 禁止
            sort: number;//	排序 值越大越靠前
            fee_rate: number;//	手续费
            min_amount: number;//	最小值
            max_amount: number;//	最大值
        }
        [paymentManageApi.fcPayChannelOutUpdate]: {
            id: string;//	id
            channel_name: string;//	渠道名称
            channel_code: string;//	渠道code
            status: number;//	状态1:正常 2:禁止
            sort: number;//	排序 值越大越靠前
            fee_rate: number;//	手续费
            min_amount: number;//	最小值
            max_amount: number;//	最大值
        }
        [paymentManageApi.fcPayChannelOutDelete]: {
            id: string;//	id
        }
        /**------------------------------------------ */
        [paymentManageApi.fcPaymentOutFindPage]: {
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            payment_name?: string;//	代付通道名称
            payment_code?: string;//	代付通道code
            channel_name?: string;//	代付渠道名称
            channel_code?: string;//	代付渠道code
            status?: number;//	状态 1:正常 2: 禁止
        }
        [paymentManageApi.fcPaymentOutSave]: {
            payment_name: string;//	代付通道名称
            payment_code: string;//	代付通道code
            channel_name: string;//	代付渠道名称
            channel_code: string;//	代付渠道code
            status: number;//	状态 1:正常 2:禁止
            sort?: number;//	排序：值越大越靠前
            icon?: string;//	图片
            third_code?: string;//	三方code 下发bankName
        }
        [paymentManageApi.fcPaymentOutUpdate]: {
            id: string;//	id
            payment_name: string;//	代付通道名称
            payment_code: string;//	代付通道code
            channel_name: string;//	代付渠道名称
            channel_code: string;//	代付渠道code
            status: number;//	状态 1:正常 2:禁止
            sort?: number;//	排序：值越大越靠前
            icon?: string;//	图片
            third_code?: string;//	三方code 下发bankName
        }
        [paymentManageApi.fcPaymentOutDelete]: {
            id: string;//	id
        }
        /***-------------- */
        [paymentManageApi.fcChannelBankImgFindPage]: {
            payment_name?: string;//	通道名称
            pageSize?: number;//	页条数
            current?: number;//	当前页码
        }
        [paymentManageApi.fcChannelBankImgSave]: {
            status: number;//	状态 1：启动 2 关闭
            channel_code: string;//	渠道code
            payment_code: string;//	通道code
            channel_name: string;//	渠道名称
            payment_name: string;//	通道名称
            icon: string;//	图片
            icon_path: string;//	图片路径
            img: string;//	底图
            img_path: string;//	底图路径
            sort: number;//	排序
        }
        [paymentManageApi.fcChannelBankImgUpdate]: {
            id: string;//	id
            status: number;//	状态 1：启动 2 关闭
            channel_code: string;//	渠道code
            payment_code: string;//	通道code
            channel_name: string;//	渠道名称
            payment_name: string;//	通道名称
            icon: string;//	图片
            icon_path: string;//	图片路径
            img: string;//	底图
            img_path: string;//	底图路径
            sort: number;//	排序
        }
        [paymentManageApi.fcChannelBankImgDelete]: {
            id: string;//	id
        }
    }

    interface responseDataType {
        [paymentManageApi.fcPayChannelSumFindPage]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6:数字货币
            status: number;//	状态 1:正常 2:禁止
            sort: number;//	值越大越靠前
            icon: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 2 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 2 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 2 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 2 不显示
            amount_range: string;//	固定金额框，多个金额用,隔开
        },
        [paymentManageApi.fcPayChannelSumSave]: {
        },
        [paymentManageApi.fcPayChannelSumFindByKey]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            icon: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            amount_range: string;//	固定金额框，多个金额用, 隔开
        },
        [paymentManageApi.fcPayChannelSumUpdate]: {
        },
        [paymentManageApi.fcPayChannelSumDelete]: {
        },
        /**------------------------------------------------------ */
        [paymentManageApi.fcPayChannelFindPage]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            icon: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 0 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 0 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 0 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 0 不显示
            amount_range: string;//	固定金额框，多个金额用,隔开
            merchant_code: string;
            merchant_name: string;
        },
        [paymentManageApi.fcPayChannelFindByKey]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            channel_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            icon: string;//	图标
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最低VIP等级
            max_level: number;//	最高VIP等级
            hot: number;//	推荐显示 1 显示 0 不显示
            input_amount_display: number;//	输入金额是否显示 1 显示 0 不显示
            input_name_display: number;//	输入存款姓名是否显示 1 显示 0 不显示
            input_virtual_pay_address: number;//	输入虚拟币地址是否显示 1 显示 0 不显示
            input_virtual_pay_show: number;//	虚拟本地币选择显示 1 显示 0 不显示
            amount_range: string;//	固定金额框，多个金额用,隔开
        },
        [paymentManageApi.fcPayChannelUpdate]: {
        },
        [paymentManageApi.fcPayChannelSave]: {
        },
        [paymentManageApi.fcPayChannelDelete]: {
        },
        /**------------------------------------------------------ */
        [paymentManageApi.fcPaymentSumFindPage]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            payment_code: string;//	支付通道code
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2:禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            fee_rate: number;//	费率
            amount_range: string;//	固定金额框，多个金额用,隔开
            remark: string;//	备注
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	更新时间
            update_by: string;//	更新人
            merchant_code: string;
            merchant_name: string;
        },
        [paymentManageApi.fcPaymentSumFindByKey]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            payment_code: string;//	支付通道code
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2:禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            fee_rate: number;//	费率
            amount_range: string;//	固定金额框，多个金额用,隔开
            remark: string;//	备注
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	更新时间
            update_by: string;//	更新人
        },
        [paymentManageApi.fcPaymentSumUpdate]: {
        },
        [paymentManageApi.fcPaymentSumDelete]: {
        },
        [paymentManageApi.fcPaymentSumSave]: {
        },
        /** ------------------------------------------------------ */
        [paymentManageApi.fcPaymentFindPage]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            payment_code: string;//	支付通道code
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            merchant_code: string;//	商户code
            fee_rate: number;//	费率
            amount_range: string;//	固定金额框，多个金额用,隔开
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	更新时间
            update_by: string;//	更新人
            remark: string;//	备注
        },
        [paymentManageApi.fcPaymentFindByKey]: {
            id: string;//	id
            channel_name: string;//	支付渠道名称
            channel_code: string;//	支付渠道code
            payment_name: string;//	支付通道名称
            pay_alias_name: string;//	支付通道别名
            bonus_rate: number;//	优惠比例
            payment_code: string;//	支付通道code
            pay_id: string;//	支付通道产品 id
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	值越大越靠前
            min_amount: number;//	最小金额
            max_amount: number;//	最大金额
            min_level: number;//	最小vip等级
            max_level: number;//	最大vip等级
            merchant_code: string;//	商户code
            fee_rate: number;//	费率
            amount_range: string;//	固定金额框，多个金额用,隔开
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	更新时间
            update_by: string;//	更新人
        },
        [paymentManageApi.fcPaymentUpdate]: {},
        [paymentManageApi.fcPaymentSave]: {},
        [paymentManageApi.fcPaymentDelete]: {},
        /***-------------------- */
        [paymentManageApi.fcBindBankTypeFindPage]: {
            id: string;//	id
            bank_name: string;//	银行卡名称
            bank_code: string;//	银行简码
            status: number;//	状态 1：可用，2: 不可用
            sort: number;//	值越大越靠前
            bank_img: string;//	图标
        }
        [paymentManageApi.fcBindBankTypeFindByKey]: {
            id: string;//	id
            bank_name: string;//	银行卡名称
            bank_code: string;//	银行简码
            status: number;//	状态 1：可用，2: 不可用
            sort: number;//	值越大越靠前
            bank_img: string;//	图标
        }
        [paymentManageApi.fcBindBankTypeSave]: {}
        [paymentManageApi.fcBindBankTypeUpdate]: {}
        [paymentManageApi.fcBindBankTypeDelete]: {}
        /**------------------------------------------ */
        [paymentManageApi.fcPayChannelOutFindPage]: {
            channel_name: string;//	渠道名称
            channel_code: string;//	渠道code
            status: number;//	状态1:正常 2: 禁止
            sort: number;//	排序 值越大越靠前
            fee_rate: number;//	手续费
            min_amount: number;//	最小值
            max_amount: number;//	最大值
        }
        [paymentManageApi.fcPayChannelOutSave]: {}
        [paymentManageApi.fcPayChannelOutUpdate]: {}
        [paymentManageApi.fcPayChannelOutDelete]: {}
        /**------------------------------------------ */
        [paymentManageApi.fcPaymentOutFindPage]: {
            id: string;//	id
            payment_name: string;//	代付通道名称
            payment_code: string;//	代付通道code
            channel_name: string;//	代付渠道名称
            channel_code: string;//	代付渠道code
            status: number;//	状态 1:正常 2: 禁止
            sort: number;//	排序：值越大越靠前
            icon: string;//	图片
            third_code: string;//	三方code 下发bankName
        }
        [paymentManageApi.fcPaymentOutSave]: {}
        [paymentManageApi.fcPaymentOutUpdate]: {}
        [paymentManageApi.fcPaymentOutDelete]: {}

        /**----------------------- */
        [paymentManageApi.fcChannelBankImgFindPage]: {
            status: number;//	状态 1：启动 2 关闭
            id: string;//	id
            channel_code: string;//	渠道code
            payment_code: string;//	通道code
            channel_name: string;//	渠道名称
            payment_name: string;//	通道名称
            icon: string;//	图片
            icon_path: string;//	图片路径
            img: string;//	底图
            img_path: string;//	底图路径
        }
        [paymentManageApi.fcChannelBankImgSave]: {}
        [paymentManageApi.fcChannelBankImgUpdate]: {

        }
        [paymentManageApi.fcChannelBankImgDelete]: {}
    }
}

type MappedResponseDataType<T extends paymentManageApi> = {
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

export async function requestGameManageInfo<T extends paymentManageApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case paymentManageApi.fcPayChannelSumFindPage:
        case paymentManageApi.fcPayChannelSumFindByKey:

        case paymentManageApi.fcPayChannelFindPage:
        case paymentManageApi.fcPayChannelFindByKey:

        case paymentManageApi.fcPaymentSumFindPage:
        case paymentManageApi.fcPaymentSumFindByKey:

        case paymentManageApi.fcPaymentFindPage:
        case paymentManageApi.fcPaymentFindByKey:
        case paymentManageApi.fcBindBankTypeFindPage:
        case paymentManageApi.fcBindBankTypeFindByKey:
        case paymentManageApi.fcPayChannelOutFindPage:
        case paymentManageApi.fcPaymentOutFindPage:
        case paymentManageApi.fcChannelBankImgFindPage:
            return request.get({ url: `/api/${port}`, params });
        case paymentManageApi.fcPayChannelSumUpdate:
        case paymentManageApi.fcPayChannelSumSave:
        case paymentManageApi.fcPayChannelSumDelete:

        case paymentManageApi.fcPayChannelUpdate:
        case paymentManageApi.fcPayChannelSave:
        case paymentManageApi.fcPayChannelDelete:

        case paymentManageApi.fcPaymentSumUpdate:
        case paymentManageApi.fcPaymentSumDelete:
        case paymentManageApi.fcPaymentSumSave:
        case paymentManageApi.fcPaymentUpdate:
        case paymentManageApi.fcPaymentDelete:
        case paymentManageApi.fcPaymentSave:
        case paymentManageApi.fcBindBankTypeSave:
        case paymentManageApi.fcBindBankTypeUpdate:
        case paymentManageApi.fcBindBankTypeDelete:
        case paymentManageApi.fcPayChannelOutSave:
        case paymentManageApi.fcPayChannelOutUpdate:
        case paymentManageApi.fcPayChannelOutDelete:
        case paymentManageApi.fcPaymentOutSave:
        case paymentManageApi.fcPaymentOutUpdate:
        case paymentManageApi.fcPaymentOutDelete:
        case paymentManageApi.fcChannelBankImgSave:
        case paymentManageApi.fcChannelBankImgUpdate:
        case paymentManageApi.fcChannelBankImgDelete:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
