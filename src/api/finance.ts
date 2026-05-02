import request from "@/utils/request";

export const enum financeApi {
    /**人工存扣 */
    fcUserWalletFindPage = "fcUserWallet/findPage",
    fcUserWalletFcOrderManageOptFindPage = "fcUserWallet/fcOrderManageOpt/findPage",
    fcUserWalletManagerOpt = "fcUserWallet/managerOpt",
    /**提现管理 */
    fcOrderWithdrawFindPage = "fcOrderWithdraw/findPage",
    fcOrderWithdrawAudit = "fcOrderWithdraw/audit",
    fcOrderWithdrawNo = "fcOrderWithdraw/no",
    fcOrderWithdrawYes = "fcOrderWithdraw/yes",
    fcOrderWithdrawAnotherPay = "fcOrderWithdraw/anotherPay",
    /**充值列表 */
    fcOrderDepositFindPage = "fcOrderDeposit/findPage",
    fcOrderDepositYes = "fcOrderDeposit/yes",
    fcOrderDepositNo = "fcOrderDeposit/no",
    /**财务汇款申请 */
    fcOrderWithdrawPaymentOutFindPage = "fcOrderWithdrawPaymentOut/findPage",
    fcOrderWithdrawPaymentOutUpWithdrawStats = "fcOrderWithdrawPaymentOut/upWithdrawStats",
    /**提现信息维护 */
    fcUserWithdrawBankBindFindPage = "fcUserWithdrawBankBind/findPage",
    fcUserWithdrawBlockchainBindFindPage = "fcUserWithdrawBlockchainBind/findPage",
    fcUserWithdrawOnlineBindFindPage = "fcUserWithdrawOnlineBind/findPage",
    fcUserWithdrawBankBindDelete = "fcUserWithdrawBankBind/delete",
    fcUserWithdrawBlockchainBindDelete = "fcUserWithdrawBlockchainBind/delete",
    fcUserWithdrawOnlineBindDelete = "fcUserWithdrawOnlineBind/delete",
    /**资金流水 */
    fcTranscationCashflow = "fcTranscation/cashflow",
}

declare global {
    interface requsetDataType {
        [financeApi.fcUserWithdrawBankBindFindPage]: {
            payment_name?: string;//	通道名称
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            user_id?: string;//	用户编码
        }
        [financeApi.fcUserWithdrawBlockchainBindFindPage]: {
            payment_name?: string;///	通道名称
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            user_id?: string;//	用户编码
        }
        [financeApi.fcUserWithdrawOnlineBindFindPage]: {
            payment_name?: string;///	通道名称
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            user_id?: string;//	用户编码
        }

        [financeApi.fcUserWithdrawBankBindDelete]: {
            id: string;//	id
        }
        [financeApi.fcUserWithdrawBlockchainBindDelete]: {
            id: string;//	id
        }
        [financeApi.fcUserWithdrawOnlineBindDelete]: {
            id: string;//	id
        }

        [financeApi.fcUserWalletFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            user_id?: string;//	用户id
            user_name?: string;//	用户名字
        }
        [financeApi.fcUserWalletFcOrderManageOptFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            user_id?: string;//	用户id
            trs_type?: number;//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
            score_type?: number;//	分类型 1 上分 2 下分
            flow_multiple?: number;//	流水倍数
            merchant_code?: string;
        }
        [financeApi.fcUserWalletManagerOpt]: {
            user_id: string;//	用户id
            amount: number;//	用户金额
            trs_type: number;//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
            score_type: number;//	分类型 1 上分 2 下分
            flow_multiple?: number;//	流水倍数
            remarks?: string;//	备注
        }
        /**------------------------------------------ */
        [financeApi.fcOrderWithdrawFindPage]: {
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            status?: number;//	状态 0: 待审核 1:等待出款 2:拒绝 3:已完成 4: 取消订单 - 1：历史订单
            startAt?: string;//	申请时间开始
            endAt?: string;//	申请时间结束
            order_sn?: string;//	提款单号
            user_name?: string;//	用户名
            user_id?: string;//	用户编码
            order_type?: string;//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
            another_pay_status?: number;//	0 无代付 1 代付中 2 代付失败 3 代付成功
            merchant_code?: string;
        }
        [financeApi.fcOrderWithdrawAudit]: {
            id: string;//	id
            remark?: string;//	备注
        }
        [financeApi.fcOrderWithdrawNo]: {
            id: string;//	id
            remark?: string;//	备注
        }
        [financeApi.fcOrderWithdrawYes]: {
            id: string;//	id
            remark?: string;//	备注
        }
        [financeApi.fcOrderWithdrawAnotherPay]: {
            id: string;//	id
            remark?: string;//	备注
        }
        /** */

        [financeApi.fcOrderDepositFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            channel_code?: string;//	支付渠道code
            channel_type?: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
            payment_code?: string;//	支付通道 code
            order_sn?: string;//	订单号
            user_id?: string;//	用户id
            status?: number;//	1:待处理 2:拒绝 3:已通过 7: 待支付
            merchant_code?: string;//	包网商户code
            startAt?: string;//	创建开始时间
            endAt?: string;//	创建结束时间
            last_startAt?: string;//	支付开始时间
            last_endAt?: string;//	支付结束时间
        }
        [financeApi.fcOrderDepositYes]: {
            id?: string;//	id
            status?: number;//	1:待处理 2:拒绝 3:已通过 7: 待支付
            remark?: string;//	审核备注
        }
        [financeApi.fcOrderDepositNo]: {
            id?: string;//	id
            status?: number;//	1:待处理 2:拒绝 3:已通过 7: 待支付
            remark?: string;//	审核备注
        }

        [financeApi.fcOrderWithdrawPaymentOutFindPage]: {
            pageSize?: number;//	页条数
            current?: number;//	当前页码
            startAt?: string;//	申请时间开始
            endAt?: string;//	申请时间结束
            order_sn?: string;//	提款单号
            user_name?: string;//	用户名
            user_id?: string;//	用户编码
            id?: string;
            order_type?: string;//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
            status?: number;//	查询状态（0 未打款；1 已打款；2 打款中；-1 无（默认）
        }
        [financeApi.fcOrderWithdrawPaymentOutUpWithdrawStats]: {
            id: string;//	ID
            withdraw_status: string;//	打款状态（0 未打款；2 已打款
            remark: string;//	备注
        }
        [financeApi.fcTranscationCashflow]: {
            merchant_code?: string;//	商户code
            funding_type?: string;//	交易类型
            user_id?: string;//	玩家ID
            user_name?: string;//	用户账号
            startAt?: string;//	开始时间
            endAt?: string;//	结束时间
        }
    }

    interface responseDataType {
        [financeApi.fcUserWithdrawBankBindFindPage]: {
            id: string;//	id
            account_bank_type: string;//	银行名称,如中国农业银行等
            account_bank_code: string;//	银行简码
            account_number: string;//	银行账号
            bank_address: string;//	银行开户行
            account_holder: string;//	持卡人姓名
            user_id: string;//	用户编码
        }
        [financeApi.fcUserWithdrawBlockchainBindFindPage]: {
            id: string;//	id
            blockchain_address: string;//	地址
            real_name: string;//	真实姓名
            payment_name: string;//	通道（虚拟币类型）
            user_id: string;//	用户编码
        }
        [financeApi.fcUserWithdrawOnlineBindFindPage]: {
            id: string;//	id
            account_number: string;//	账号
            account_holder: string;//	真实姓名
            user_id: string;//	用户编码
        }

        [financeApi.fcUserWithdrawBankBindDelete]: {}
        [financeApi.fcUserWithdrawBlockchainBindDelete]: {}
        [financeApi.fcUserWithdrawOnlineBindDelete]: {}


        [financeApi.fcUserWalletFindPage]: {
            id: string;//	id
            user_id: string;//	用户id
            user_name: string;//	用户名
            currency: string;//	货币类型
            total_amount: number;//	总金额
            ava_amount: number;//	可用金额
            fronzen_amount: number;//	冻结金额
            is_lock: number;//	钱包状态 1禁用 2正常
            merchant_code: string;//	商户code
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	修改时间
            update_by: string;//	更新人
        }
        [financeApi.fcUserWalletFcOrderManageOptFindPage]: {
            id: string;//	id
            user_id: string;//	用户id
            user_name: string;//	用户名
            trs_type: number;//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
            score_type: number;//	分类型 1 上分 2 下分
            status: number;//	状态 1 完成 2 失败
            amount: number;//	金额
            transcation_before: number;//	账变前金额
            transcation_after: number;//	账变后金额
            flow_multiple: number;//	流水倍数
            remarks: string;//	备注
            merchant_code: string;//	商户号
            create_by: string;//	创建人
            update_by: string;//	修改人
            create_time: string;//	创建时间
            update_time: string;//	修改时间
        }
        [financeApi.fcUserWalletManagerOpt]: {}
        /**------------------------------------------ */
        [financeApi.fcOrderWithdrawFindPage]: {
            id: string;//	ID
            order_sn: string;//	提款单号
            user_name: string;//	账号
            user_id: string;//	用户编码
            order_type: string;//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
            amount: number;//	申请金额
            pre_amount: number;//	出款金额
            account_bank_type: string;//	提款类型
            account_holder: string;//	真实姓名
            account_number: string;//	银行卡或者支付宝账号
            create_time: string;//	申请时间
            auth_time: string;//	审核时间
            auth_by: string;//	审核人
            remark: string;//	备注
            another_pay_time: string;//	代付时间
            status: number;//	状态 0: 待审核 1:等待出款 2:拒绝 3:已完成 4:取消订单
            deposit_withdraw_sub_amount: number;//	财务输赢（存提差）
            another_pay_status: number;//	0 无代付 1 代付中 2 代付失败 3 代付成功
            virtual_address: string;//	虚拟币地址
            virtual_type: string;//	通道，虚拟币类型
            merchant_code: string;//	商户code
            withdraw_status: number;//	0 未打款；2 已打款
            callback_remark: string;
            update_time: string;
            update_by: string;
        }
        [financeApi.fcOrderWithdrawPaymentOutUpWithdrawStats]: {

        }
        [financeApi.fcOrderWithdrawAudit]: {
        }
        [financeApi.fcOrderWithdrawNo]: {}
        [financeApi.fcOrderWithdrawYes]: {}
        [financeApi.fcOrderWithdrawAnotherPay]: {}
        /**---- */
        [financeApi.fcOrderDepositFindPage]: {
            id: string;//	id
            user_id: string;//	用户id
            user_name: string;//	用户名
            order_sn: string;//	订单号
            amount: number;//	金额
            bonus_rate: number;//	优惠比例
            bonus_amount: number;//	优惠金额
            fact_amount: number;//	实际金额
            sum_amount: number;//	总充值金额
            fee_rate: number;//	手续费比例
            fee: number;//	手续费
            status: number;//	1:待处理 2:拒绝 3:已通过 7: 待支付
            channel_code: string;//	支付渠道code
            order_type: number;//	支付渠道类型  1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6:数字货币 20 人工充值
            order_second_type: number;//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6:数字货
            payment_code: string;//	支付通道 code
            payment_name: string;//	支付通道名称
            pay_alias_name: string;//	支付通道名称别名
            payment_id: string;//	支付通道产品id
            auth_by: string;//	审核人员
            auth_time: string;//	审核时间
            remark: string;//	审核备注
            deposit_remark: string;//	存款备注
            merchant_code: string;//	商户号
            pay_time: string;//	支付时间
            create_time: string;//	创建时间
            create_by: string;//	创建人
            update_time: string;//	修改时间
            update_by: string;//	修改人
            ip: string;//
        }
        [financeApi.fcOrderDepositYes]: {}
        [financeApi.fcOrderDepositNo]: {}

        [financeApi.fcOrderWithdrawPaymentOutFindPage]: {
            user_name: string;//	用户名
            user_id: string;//	用户编码
            order_sn: string;//	提款单号
            id: string;//	代付单号(订单编号)
            create_time: string;//	申请时间
            deposit_withdraw_sub_amount: number;//	财务输赢
            remark: string;//	备注
            order_type: number;//	订单类型 1 银行卡 3 虚拟币 4: 支付宝
            apply_amount: number;//	提款申请金额
            amount: number;//	代付金额
            status: number;//	代付状态 0: 等待代付 1: 代付中 2 代付失败 3 代付成功 4 提交失败
            third_code: string;//	三方cod
            update_time: string;//更新时间
            update_by: string;//更新人
            withdraw_amount: number;//	提款金额
            withdraw_status: number;//	打款状态： 0 未打款；1 已打款
            audit_status: number;//	审核状态：0 未审核；1 审核通过；2 审核拒绝
        }
        [financeApi.fcTranscationCashflow]: {
            id: string;//	id
            user_id: string;//	用户id
            user_name: string;//	用户名
            status: number;//	1:通过 2：不通过
            amount: number;//	转账金额
            transcation_before: number;//	账变前金额
            transcation_after: number;//	账变后金额
            remark: string;//	备注
            funding_type: number;//	交易类型
            funding_subtype: string;//	交易子类型（注：该值为文字字符串）
            merchant_code: string;//	商户code
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
        }
    }
}

type MappedResponseDataType<T extends financeApi> = {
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

export async function requestGameManageInfo<T extends financeApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case financeApi.fcUserWithdrawBankBindFindPage:
        case financeApi.fcUserWithdrawBlockchainBindFindPage:
        case financeApi.fcUserWithdrawOnlineBindFindPage:
        case financeApi.fcUserWalletFindPage:
        case financeApi.fcUserWalletFcOrderManageOptFindPage:
        case financeApi.fcOrderWithdrawFindPage:
        case financeApi.fcOrderDepositFindPage:
        case financeApi.fcOrderWithdrawPaymentOutFindPage:
        case financeApi.fcTranscationCashflow:
            return request.get({ url: `/api/${port}`, params });
        case financeApi.fcUserWalletManagerOpt:
        case financeApi.fcOrderWithdrawAudit:
        case financeApi.fcOrderWithdrawNo:
        case financeApi.fcOrderWithdrawYes:
        case financeApi.fcOrderWithdrawAnotherPay:
        case financeApi.fcUserWithdrawBankBindDelete:
        case financeApi.fcUserWithdrawBlockchainBindDelete:
        case financeApi.fcUserWithdrawOnlineBindDelete:
        case financeApi.fcOrderDepositYes:
        case financeApi.fcOrderDepositNo:
        case financeApi.fcOrderWithdrawPaymentOutUpWithdrawStats:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
