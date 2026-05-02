import request from "@/utils/request";

export const enum userManageApi {
    /**转账列表 */
    fcVenueTransferFindPage = "fcVenueTransfer/findPage",
    /**转账人工处理-转入失败 */
    fcVenueTransferDepositNo = "fcVenueTransfer/deposit/no",
    /**转账人工处理-转入成功 */
    fcVenueTransferDepositYes = "fcVenueTransfer/deposit/yes",
    /**转账人工处理-转出失败 */
    fcVenueTransferWithdrawNo = "fcVenueTransfer/withdraw/no",
    /**转账人工处理-转出成功 */
    fcVenueTransferWithdrawYes = "fcVenueTransfer/withdraw/yes",
    /**vip */
    fcVipFindPage = "fcVip/findPage",
    fcVipFindByKey = "fcVip/findByKey",
    fcVipSave = "fcVip/save",
    fcVipUpdate = "fcVip/update",
    fcVipDelete = "fcVip/delete",
    /**用户 */
    fcUserMaterialFindPage = "fcUserMaterial/findPage",
    fcUserMaterialFindByKey = "fcUserMaterial/findByKey",
    fcUserMaterialUpdate = "fcUserMaterial/update",
    fcUserMaterialUpdateStatus = "fcUserMaterial/update/loginStatus",
    fcUserMaterialUpdateRemark = "fcUserMaterial/update/remark",
    /**用户提款状态 */
    fcUserMaterialUpdateWithdraw = "fcUserMaterial/update/withdraw",
    fcUserMaterialUpdateRealName = "fcUserMaterial/update/realName",
    fcUserMaterialClearTel = "fcUserMaterial/clear/tel",

    /**玩家查重 */
    fcUserMaterialRepeat = "fcUserMaterial/repeat",

    /**账号安全 */
    adminUserSecurity = "adminUser/security",

    /**获取身份验证器 */
    mfaGetMFA = "mfa/getMFA",
    /* 验证器绑定接口 */
    mfaValidate_bind = "mfa/validate_bind",
    /* 验证器用户验证接口 */
    mfaValidate = "mfa/validate",
}

declare global {
    interface requsetDataType {
        [userManageApi.fcVenueTransferFindPage]: {
            current?: string;//	页码
            pageSize?: string;//	页条数
            merchant_code?: string;
            user_id?: string;
            status: string;//	-1 全部,状态： 0 处理中， 1 成功 ，2 失败
        };
        [userManageApi.fcVenueTransferDepositNo]: {
            id: string;//	id
        };
        [userManageApi.fcVenueTransferDepositYes]: {
            id: string;//	id
        };
        [userManageApi.fcVenueTransferWithdrawNo]: {
            id: string;//	id
        };
        [userManageApi.fcVenueTransferWithdrawYes]: {
            id: string;//	id
        };
        /**------------ */
        [userManageApi.fcVipFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
        }
        [userManageApi.fcVipFindByKey]: {}
        [userManageApi.fcVipSave]: {
            vip_name: string;//	vip名称
            level: number;//	vip等级
            min_bet_amount: number;//	晋级打码流水
            upgrade_gift: number;//	升级礼金
            weekly_gift: number;//	周俸禄
            monthly_gift: number;//	月俸禄
            yearly_gift: number;//	年俸禄
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            merchant_code?: string;//	商户code
        }
        [userManageApi.fcVipUpdate]: {
            id: string;//	id
            vip_name: string;//	vip名称
            level: number;//	vip等级
            min_bet_amount: number;//	晋级打码流水
            upgrade_gift: number;//	升级礼金
            weekly_gift: number;//	周俸禄
            monthly_gift: number;//	月俸禄
            yearly_gift: number;//	年俸禄
            create_by?: string;//	创建人
            update_by?: string;//	修改人
            create_time?: string;//	创建时间
            update_time?: string;//	修改时间
            merchant_code?: string;//	商户code
        }
        [userManageApi.fcVipDelete]: {
            id: string;//	id
        }
        /**------------------------------- */
        [userManageApi.fcUserMaterialFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            user_id?: string;//	用户id
            user_name?: string;//	用户名字
            tel?: string;//	手机号码
            real_name?: string;//	支付宝姓名
            last_login_ip?: string;//	最后登录IP
            register_ip?: string;//	第一次注册IP
            regist_visitor_id?: string;//	注册的mac 地址
            merchant_code?: string;//	商户code
            startAt?: string;//	注册开始时间
            endAt?: string;//	注册结束时间
        }
        [userManageApi.fcUserMaterialFindByKey]: {
            user_id?: string;//	用户id
        }
        [userManageApi.fcUserMaterialUpdate]: {
            user_id?: string;//	用户id
            user_name?: string;//	用户名
            nick_name?: string;//	用户名字昵称
            tel?: string;//	手机号码
            parent_id?: string;//	上级Id
            sex?: number;//	性别, 1: 男 2: 女
            email?: string;//	电子邮箱
            qq?: string;//	qq号
            wx?: string;//	微信
            address?: string;//	地址信息
            birthday?: string;//	生日
            level?: string;//	用户等级
            vip?: string;//	vip显示
            avatar?: string;//	头像路径
            last_login_ip?: string;//	最后登录IP
            register_ip?: string;//	第一次注册IP
            visitor_id?: string;//	mac 地址
            last_visitor_id?: string;//	最后登录的mac地址
            merchant_code?: string;//	商户code
            agent_invite_code?:number;
        }
        [userManageApi.fcUserMaterialUpdateStatus]: {
            user_id: string;//	用户id
            login_status: number;//	0 正常 1 禁止
        }
        [userManageApi.fcUserMaterialUpdateRemark]: {
            user_id: string;//	用户id
            remark: string;//	备注
        }
        /**----------- */
        [userManageApi.fcUserMaterialRepeat]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            tel?: string;//	手机号码
            real_name?: string;//	真实姓名
            last_login_ip?: string;//	最后登录IP
            register_ip?: string;//	第一次注册IP
            regist_visitor_id?: string;//	注册的mac 地址
            merchant_code?: string;//	商户code
        }

        [userManageApi.fcUserMaterialUpdateWithdraw]: {
            user_id: string;//	用户id
            is_withdraw: number;//	是否可提款 1:可以 2: 不可以
        }
        [userManageApi.fcUserMaterialUpdateRealName]: {
            user_id: string;//	用户id
            real_name: string;//	用户真实姓名
        }
        [userManageApi.fcUserMaterialClearTel]: {
            user_id: string;//	用户id
        }
        [userManageApi.adminUserSecurity]: {
            mobile: string;//	手机号（仅更新联系方式有效）
            confirm_mobile: string;//	确认手机号（仅更新联系方式有效）
            new_password: string;//	新密码（仅更新密码有效）
            confirm_password: string;//	确认新密码（仅更新密码有效）
        }
        [userManageApi.mfaGetMFA]: {

        }
        [userManageApi.mfaValidate_bind]: {
            secret: string;//	密钥
            validate_code: string;//	验证码
        }
        [userManageApi.mfaValidate]: {
            validate_code: string;//	验证码
        }
    }

    interface responseDataType {
        [userManageApi.fcVenueTransferFindPage]: {
            id: string;//	id
            order_sn: string;//	订单号
            status: number;//	状态： 0: ‘处理中’, 1: ‘成功’, 2: ‘失败’,
            venue_code: string;//	场馆code
            user_name: string;//	用户名
            amount: number;// 金额
            opt_type: number;//	转账类型 1: 转入, 2: 转出,
            create_time: string;//	创建时间
            merchant_code: string;//	商户编码
        };
        [userManageApi.fcVenueTransferDepositNo]: {
        };
        [userManageApi.fcVenueTransferDepositYes]: {
        };
        [userManageApi.fcVenueTransferWithdrawNo]: {
        };
        [userManageApi.fcVenueTransferWithdrawYes]: {
        };
        /**------------ */
        [userManageApi.fcVipFindPage]: {
            id: string;//	id，工单编号
            vip_name: string;//	vip名称
            level: number;//	vip等级
            min_bet_amount: number;//	晋级打码流水
            upgrade_gift: number;//	升级礼金
            weekly_gift: number;//	周俸禄
            monthly_gift: number;//	月俸禄
            yearly_gift: number;//	年俸禄
            create_by: string;//	创建人
            update_by: string;//	修改人
            create_time: string;//	创建时间
            update_time: string;//	修改时间
            merchant_code: string;//	商户code
        }
        [userManageApi.fcVipFindByKey]: {
            id: string;//	id，工单编号
            vip_name: string;//	vip名称
            level: number;//	vip等级
            min_bet_amount: number;//	晋级打码流水
            upgrade_gift: number;//	升级礼金
            weekly_gift: number;//	周俸禄
            monthly_gift: number;//	月俸禄
            yearly_gift: number;//	年俸禄
            create_by: string;//	创建人
            update_by: string;//	修改人
            create_time: string;//	创建时间
            update_time: string;//	修改时间
            merchant_code: string;//	商户code
        }
        [userManageApi.fcVipSave]: {}
        [userManageApi.fcVipUpdate]: {}
        [userManageApi.fcVipDelete]: {}
        /**------------------------------- */
        [userManageApi.fcUserMaterialFindPage]: {
            user_id: string;//	用户id
            user_name: string;//	用户名
            nick_name: string;//	用户名字昵称
            currency: string;//	货币类型
            total_amount: number;//	总金额
            ava_amount: number;//	可用金额
            fronzen_amount: number;//	冻结金额
            is_lock: number;//	钱包状态 1禁用 2正常
            is_withdraw: number;//	是否可提款 1:可以 2:不可以
            is_bonus: number;//	是否可领取福利 1:可以 2:不可以
            tel: string;//	手机号码
            parent_id: string;//	上级Id
            agent_id: string;//	代理Id
            agent_name: string;//	代理账号
            sex: number;//	性别, 1:男 2: 女
            email: string;//	电子邮箱
            qq: string;//	qq号
            wx: string;//	微信
            alipay: string;//	支付宝
            alipay_realname: string;//	支付宝姓名
            address: string;//	地址信息
            birthday: string;//	生日
            level: string;//	用户等级
            vip: string;//	vip显示
            avatar: string;//	头像路径
            last_login_ip: string;//	最后登录IP
            register_ip: string;//	第一次注册IP
            visitor_id: string;//	最后登录的mac 地址
            regist_visitor_id: string;//	注册的mac地址
            merchant_code: string;//	商户code    
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
            agent_invite_code: string;//	代理邀请码
        }
        [userManageApi.fcUserMaterialFindByKey]: {
            user_id: string;//	用户id
            user_name: string;//	用户名
            real_name: string;//	用户姓名
            nick_name: string;//	用户名字昵称
            currency: string;//	货币类型
            total_amount: number;//	总金额
            ava_amount: number;//	可用金额
            fronzen_amount: number;//	冻结金额
            is_lock: number;//	钱包状态 1禁用 2正常
            is_withdraw: number;//	是否可提款 1:可以 2:不可以
            is_bonus: number;//	是否可领取福利 1:可以 2:不可以
            tel: string;//	手机号码
            parent_id: string;//	上级Id
            agent_id: string;//	代理Id
            agent_name: string;//	代理账号
            sex: number;//	性别, 1:男 2: 女
            email: string;//	电子邮箱
            qq: string;//	qq号
            wx: string;//	微信
            alipay: string;//	支付宝
            alipay_realname: string;//	支付宝姓名
            address: string;//	地址信息
            birthday: string;//	生日
            level: string;//	用户等级
            vip: string;//	vip显示
            avatar: string;//	头像路径
            last_login_ip: string;//	最后登录IP
            register_ip: string;//	第一次注册IP
            visitor_id: string;//	最后登录的mac 地址
            regist_visitor_id: string;//	注册的mac地址
            merchant_code: string;//	商户code
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
            login_status: number;//	0正常 1禁止
            agent_invite_code: string;//	代理邀请码
            recharge_amount: number;//总充值
            withdrawal_amount: number;//总提现
            win_amount: number;//总输赢
            valid_betamount: number;//总有效投注
            rebate_amount: number;//总返水金额
            promotion_amount: number;//总福利
        }
        [userManageApi.fcUserMaterialUpdate]: {
            user_id: string;//	用户id
            user_name: string;//	用户名
            nick_name: string;//	用户名字昵称
            is_withdraw: number;//	是否可提款 1:可以 2:不可以
            is_bonus: number;//	是否可领取福利 1:可以 2:不可以
            tel: string;//	手机号码
            parent_id: string;//	上级Id
            agent_id: string;//	代理Id
            agent_name: string;//	代理账号
            sex: number;//	性别, 1:男 2: 女
            email: string;//	电子邮箱
            qq: string;//	qq号
            wx: string;//	微信
            address: string;//	地址信息
            birthday: string;//	生日
            level: string;//	用户等级
            vip: string;//	vip显示
            avatar: string;//	头像路径
            last_login_ip: string;//	最后登录IP
            register_ip: string;//	第一次注册IP
            visitor_id: string;//	mac 地址
            last_visitor_id: string;//	最后登录的mac地址
            merchant_code: string;//	商户code
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
        }
        [userManageApi.fcUserMaterialUpdateStatus]: {}
        [userManageApi.fcUserMaterialUpdateRemark]: {}
        /**-------------------------------- */
        [userManageApi.fcUserMaterialRepeat]: {
            user_id: string;//	用户id
            user_name: string;//	用户名
            real_name: string;//	用户姓名
            nick_name: string;//	用户名字昵称
            is_lock: number;//	钱包状态 1禁用 2正常
            is_withdraw: number;//	是否可提款 1:可以 2: 不可以
            is_bonus: number;//	是否可领取福利 1:可以 2: 不可以
            is_active: number;//	活跃状态 1:活跃 2: 不活跃
            tel: string;//	手机号码
            parent_id: string;//	上级Id
            agent_id: string;//	代理Id
            agent_name: string;//	代理账号
            sex: number;//	性别, 1:男 2: 女
            email: string;//	电子邮箱
            qq: string;//	qq号
            wx: string;//	微信
            alipay: string;//	支付宝
            alipay_realname: string;//	支付宝姓名
            address: string;//	地址信息
            birthday: string;//	生日
            level: string;//	用户等级
            vip: string;//	vip显示
            avatar: string;//	头像路径
            last_login_ip: string;//	最后登录IP
            register_ip: string;//	第一次注册IP
            visitor_id: string;//	最后登录的mac 地址
            regist_visitor_id: string;//	注册的mac地址
            merchant_code: string;//	商户code
            create_time: string;//	注册创建时间
            update_time: string;//	修改时间
            last_login_time: string;//最后登录时间
            login_status: number;
        }
        [userManageApi.fcUserMaterialUpdateWithdraw]: {}
        [userManageApi.fcUserMaterialUpdateRealName]: {}
        [userManageApi.fcUserMaterialClearTel]: {
        }
        [userManageApi.adminUserSecurity]: {

        }
        [userManageApi.mfaGetMFA]: {
            secret: string;//	密钥
            qr: string;//	二维码（base64图片）
        }
        [userManageApi.mfaValidate_bind]: {}
        [userManageApi.mfaValidate]: {}
    }
}

type MappedResponseDataType<T extends userManageApi> = {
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

export async function requestGameManageInfo<T extends userManageApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case userManageApi.fcVenueTransferFindPage:
        case userManageApi.fcVipFindPage:
        case userManageApi.fcVipFindByKey:
        case userManageApi.fcUserMaterialFindPage:
        case userManageApi.fcUserMaterialFindByKey:
        case userManageApi.fcUserMaterialRepeat:
        case userManageApi.mfaGetMFA:
            return request.get({ url: `/api/${port}`, params });
        case userManageApi.mfaValidate_bind:
        case userManageApi.mfaValidate:
        case userManageApi.fcVenueTransferDepositNo:
        case userManageApi.fcVenueTransferDepositYes:
        case userManageApi.fcVenueTransferWithdrawNo:
        case userManageApi.fcVenueTransferWithdrawYes:
        case userManageApi.fcVipSave:
        case userManageApi.fcVipUpdate:
        case userManageApi.fcVipDelete:
        case userManageApi.fcUserMaterialUpdate:
        case userManageApi.fcUserMaterialUpdateStatus:
        case userManageApi.fcUserMaterialUpdateRemark:
        case userManageApi.fcUserMaterialUpdateWithdraw:
        case userManageApi.fcUserMaterialUpdateRealName:
        case userManageApi.fcUserMaterialClearTel:
        case userManageApi.adminUserSecurity:
            return request.post({ url: `/api/${port}`, params });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
