import request from "@/utils/request";

export const enum systemManageApi {
    /*管理用户列表 */
    adminUserFindPage = "adminUser/findPage",
    /*添加管理员 */
    adminUserSave = "adminUser/save",
    /*查询管理员 */
    adminFindByKey = "adminUser/findByKey",
    /*编辑管理员 */
    adminUserUpdate = "adminUser/update",
    /*删除管理员 */
    adminUserDelete = "adminUser/delete",
    /*修改管理后台账号*/
    adminUserUpdateDepartmentId = "adminUser/updateDepartmentId",
    /**修改管理后台账号角色 */
    adminUserUpdateRoleIds = "adminUser/updateRoleIds",

    /*角色按钮权限列表*/
    rolePermsList = "role/permslist",
    /*角色列表*/
    roleFindPage = "role/findPage",
    /*角色新增加*/
    roleSave = "role/save",
    /*角色编辑*/
    roleUpdate = "role/update",
    /*角色查询*/
    roleFindByKey = "role/findByKey",
    /*角色删除*/
    roleDelete = "role/delete",
    /*角色导航栏显示*/
    roleUpdateUserMenus = "role/updateMenus",

    /*部门列表*/
    departmentFindPage = "department/findPage",
    /*部门新增加*/
    departmentSave = "department/save",
    /*部门编辑*/
    departmentUpdate = "department/update",
    /*部门查询*/
    departmentFindByKey = "department/findByKey",
    /*部门删除*/
    departmentDelete = "department/delete",

    /*菜单列表*/
    menusFindPage = "menus/findPage",
    /*菜单列表*/
    menusFindAll = "menus/findByAll",
    /*菜单新增加*/
    menusSave = "menus/save",
    /*菜单编辑*/
    menusUpdate = "menus/update",
    /*菜单查询*/
    menusFindByKey = "menus/findByKey",
    /*菜单删除*/
    menusDelete = "menus/delete",

    /*字典列表*/
    dictsFindPage = "dicts/findPage",
    /*字典新增加*/
    dictsSave = "dicts/save",
    /*字典编辑*/
    dictsUpdate = "dicts/update",
    /*字典查询*/
    dictsFindByKey = "dicts/findByKey",
    /*字典删除*/
    dictsDelete = "dicts/delete",
    /**字典详情 */
    dictsDetailFindByAll = "dictsDetail/findByAll",
    dictsDetailUpdate = "dictsDetail/update",
    dictsDetailDelete = "dictsDetail/delete",
    dictsDetailSave = "dictsDetail/save",

    /* 清空管理账号的MFA码(谷歌验证key) */
    adminUserClearMFA = "adminUser/clearMFA",
}

declare global {
    interface requsetDataType {
        [systemManageApi.rolePermsList]: {
            id: string;//角色ID
        },
        [systemManageApi.adminUserFindPage]: {
            pageSize: number;//页条数
            current: number;//页码
            user_name?: string;//账号
        },
        [systemManageApi.adminUserSave]: {
            user_name: string;//	用户名
            account_type: number;//账号类型 1:超级管理员 2:商户管理员 3:普通账号
            pwd: string;//	密码
            user_nick: string;//	昵称
            remarks: string;//	备注
            merchant_codes?: string;//	商户号，多个商户号用 , 隔开
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.adminUserUpdate]: {
            id: string;//	id
            user_name: string;//	用户名
            account_type: number;//	账号类型 1:超级管理员 2:商户管理员 3: 普通账号
            pwd: string;//	密码，为空则不修改
            user_nick: string;//	昵称
            remarks: string;//	备注
            status: number;//	状态: 1 启用 0: 停用
            merchant_codes?: string;//	商户号，多个商户号用 , 隔开
			total_amount:any,
			limit_pertime_amount:any,
			cur_amount:any,
        },
        [systemManageApi.adminUserDelete]: {
            id: string;//	id
        },
        [systemManageApi.adminFindByKey]: {
            id?: string;//	id
            user_name?: string;//	账号名
        },
        [systemManageApi.adminUserUpdateDepartmentId]: {
            id: string;//	id
            department_id: string;//	部门 id
        },
        [systemManageApi.adminUserUpdateRoleIds]: {
            id: string;//	id
            role_ids: string;//	角色ID集合,分割
        },
        /**----------------------------------- */
        [systemManageApi.roleFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//每页显示数目
        },
        [systemManageApi.roleSave]: {
            role_name: string;//	角色名称
            meus_ids: string;//	菜单 id, 多个 id 用, 隔开
            remarks?: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.roleUpdate]: {
            id: string;//	id
            role_name: string;//	角色名称
            meus_ids: string;//	菜单 id, 多个 id 用, 隔开
            remarks?: string;//	备注
            sort: number;// 菜单排序
            status: number;// 状态: 1 启用 0: 停用
        },
        [systemManageApi.roleFindByKey]: {
        },
        [systemManageApi.roleDelete]: {
            id: string;//	id
        },
        [systemManageApi.roleUpdateUserMenus]: {
            id: string;//	角色id
            meus_ids: string;//	菜单id多个id用 ,隔开
        },
        /* ----------------------------------- */
        [systemManageApi.departmentFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            status?: number;//	状态: 1 启用 0: 停用，默认为 0
            merchant_code?: string;//	商户Code
        },
        [systemManageApi.departmentSave]: {
            department_name: string;//	部门名称
            parent_id: number;//	上级部门id
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用

        },
        [systemManageApi.departmentUpdate]: {
            id: string;//	id
            department_name: string;//	部门名称
            parent_id: number;//	上级部门id
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.departmentFindByKey]: {
            status?: number;//	状态: 1 启用 0: 停用，默认为 0
        },
        [systemManageApi.departmentDelete]: {
            id: string;//	id
        },
        /* --------------------------- */
        [systemManageApi.menusFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
        },
        [systemManageApi.menusFindAll]: {

        },
        [systemManageApi.menusSave]: {
            menu_name: string;//	菜单名称
            icon: string;//	菜单icon
            sort: number;//	菜单排序
            role_flag: string;//	菜单权限标识
            address: string;//	菜单前端地址
            parent_id: string;//	上级菜单ID
            type: string;//	:	类型 1. 目录 2.菜单 3.按钮
            show_status: number;//	1 显示 0 不显示
            open_cache: number;//	1 缓存 0 不缓存
            api_regular: string;//	权限正则匹配
        },
        [systemManageApi.menusUpdate]: {
            id: string;//	id
            menu_name: string;//菜单名称
            icon: string;//	菜单icon
            sort: number;//	菜单排序
            address: string;//菜单前端地址
            role_flag: string;//菜单权限标识
            parent_id: string;//上级菜单ID
            type: string;//	类型 1. 目录 2.菜单 3.按钮
            show_status: number;//	1 显示 0 不显示
            open_cache: number;//	1 缓存 0 不缓存
            api_regular: string;//	权限正则匹配
            perms: string;//	按钮权限
            parent_menu_name: string; //父级名称
            parent_icon: string;  //父级iocn
            parent_role_flag: string; // 父级路由
        },
        [systemManageApi.menusFindByKey]: {
            show_status: number;//	显示 1 显示 0 不显示
        },
        [systemManageApi.menusDelete]: {
            id: string;//	id
        }
        /**---------------------------- */
        [systemManageApi.dictsFindPage]: {
            current?: number;//	第几页
            pageSize?: number;//	每页显示数目
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识 code， System_Settings: 系统基本功能 Cilent_System_Settings: 客户端统一配置 status_code: 状态管理 menus_show: 显示状态 hot: 置顶状态 playGameCondition: 老虎机阀值 AutoReview: 自动参数
        },
        [systemManageApi.dictsSave]: {
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识 code， System_Settings: 系统基本功能 Cilent_System_Settings: 客户端统一配置 status_code: 状态管理 menus_show: 显示状态 hot: 置顶状态 playGameCondition: 老虎机阀值 AutoReview: 自动参数
            remarks?: string;//	备注

        },
        [systemManageApi.dictsUpdate]: {
            id: string;//	id
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识 code， System_Settings: 系统基本功能 Cilent_System_Settings: 客户端统一配置 status_code: 状态管理 menus_show: 显示状态 hot: 置顶状态 playGameCondition: 老虎机阀值 AutoReview: 自动参数
            remarks?: string;//	备注

        },
        [systemManageApi.dictsFindByKey]: {
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识 code， System_Settings: 系统基本功能 Cilent_System_Settings: 客户端统一配置 status_code: 状态管理 menus_show: 显示状态 hot: 置顶状态 playGameCondition: 老虎机阀值 AutoReview: 自动参数
        },
        [systemManageApi.dictsDelete]: {
            id: string;//	id
        },
        [systemManageApi.dictsDetailFindByAll]: {
            dicts_type_code: string;
        }
        [systemManageApi.dictsDetailUpdate]: {
            id: string;//	用户名
            dicts_type_code: string;//	字典Code码
            dicts_tag: string;//	字典标签
            dicts_value: string;//	字典值
            status: number;//	状态 0禁用 1启用
            remarks: string;//	备注
        }
        [systemManageApi.dictsDetailDelete]: {
            id: string;//	字典详情id
        }
        [systemManageApi.dictsDetailSave]: {
            dicts_type_code: string;//	字典Code码
            dicts_tag: string;//	字典标签
            dicts_value: string;//	字典值
            status: number;//	状态 0禁用 1启用
            remarks: string;//	备注
        }
        [systemManageApi.adminUserClearMFA]: {
            id: string;//	id
        }
    }

    interface responseDataType {
        [systemManageApi.adminUserFindPage]: {
            id: string;//用户id
            user_name: string;//账号
            user_nick: string;//昵称
            account_type: number;//账号类型 1:超级管理员 2:商户管理员 3:普通账号
            role_ids: string;//权限id 多个用,隔开
            status: string;//状态: 1 启用 0: 停用
            pwd: string;//密码
            remarks: string;//备注
            mfa: string;//谷歌验证码加密串
            enforce_pwd: string;//强制密码修改： 0 不强制 1 强制修改
            cur_amount?: number;//当前限额
            total_amount?: number;//总限额
        },
        [systemManageApi.adminUserSave]: {
        },
        [systemManageApi.adminFindByKey]: {
            id: string;//	用户id
            user_name: string;//	账号
            user_nick: string;//	昵称
            account_type: number;//	账号类型 1:超级管理员 2:商户管理员 3: 普通账号
            role_ids: string;//	权限id 多个用, 隔开
            status: string;//	状态: 1 启用 0: 停用
            pwd: string;//	密码
            remarks: string;//	备注
            mfa: string;//	谷歌验证码加密串
            enforce_pwd: string;//	强制密码修改： 0 不强制 1 强制修改
        },
        [systemManageApi.adminUserUpdate]: {
        },
        [systemManageApi.adminUserDelete]: {
        },
        [systemManageApi.adminUserUpdateDepartmentId]: {
        },
        [systemManageApi.adminUserUpdateRoleIds]: {
        },
        /**------------------------------- */
        [systemManageApi.roleFindPage]: {
            id: string;//	ID
            role_name: string;//	角色名称
            meus_ids: string;//	菜单 id, 多个 id 用, 隔开
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.roleSave]: {
        },
        [systemManageApi.roleUpdate]: {
        },
        [systemManageApi.roleFindByKey]: {
            id: string;//	ID
            role_name: string;//	角色名称
            meus_ids: string;//	菜单 id, 多个 id 用, 隔开
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.roleUpdateUserMenus]: {
        },
        [systemManageApi.roleDelete]: {
        },
        /* ----------- --------------------*/
        [systemManageApi.departmentFindPage]: {
            id: string;//	ID
            department_name: string;//	部门名称
            parent_id: number;//	上级部门id
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.departmentSave]: {
        },
        [systemManageApi.departmentUpdate]: {
        },
        [systemManageApi.departmentFindByKey]: {
            id: string;//	ID
            department_name: string;//	部门名称
            parent_id: number;//	上级部门id
            remarks: string;//	备注
            sort: number;//	菜单排序
            status: number;//	状态: 1 启用 0: 停用
        },
        [systemManageApi.departmentDelete]: {
        },
        /* ----------- --------------------*/
        [systemManageApi.menusFindPage]: {
            id: string;//	菜单ID
            menu_name: string;//	菜单名称
            icon: string;//	菜单icon
            sort: number;//	菜单排序
            role_flag: string;//	菜单权限标识
            address: string;//	菜单前端地址
            parent_id: string;//	上级菜单ID
            type: string;//	类型 1. 目录 2.菜单 3.按钮
            show_status: number;//	1 显示 0 不显示
            api_regular: string;//	权限正则匹配
        },
        [systemManageApi.menusFindAll]: {
            id: string;//	菜单ID
            menu_name: string;//	菜单名称
            icon: string;//	菜单icon
            sort: number;//	菜单排序
            role_flag: string;//	菜单权限标识
            address: string;//	菜单前端地址
            parent_id: string;//	上级菜单ID
            type: string;//	类型 1. 目录 2.菜单 3.按钮
            show_status: number;//	1 显示 0 不显示
            api_regular: string;//	权限正则匹配
        },
        [systemManageApi.menusSave]: {
        },
        [systemManageApi.menusUpdate]: {
        },
        [systemManageApi.menusFindByKey]: {
            id: string;//	菜单ID
            menu_name: string;//	菜单名称
            icon: string;//	菜单icon
            sort: number;//	菜单排序
            role_flag: string;//	菜单权限标识
            address: string;//	菜单前端地址
            parent_id: string;//	上级菜单ID
            type: string;//	类型 1. 目录 2.菜单 3.按钮
            show_status: number;//	1 显示 0 不显示
            api_regular: string;//	权限正则匹配
        },
        [systemManageApi.menusDelete]: {
        },

        /**-*----------------------------------- */
        [systemManageApi.dictsFindPage]: {
            id: string;//	字典Id
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识
            remarks: string;//	备注
        },
        [systemManageApi.dictsSave]: {

        },
        [systemManageApi.dictsUpdate]: {

        },
        [systemManageApi.dictsFindByKey]: {
            id: string;//	字典Id
            dicts_name: string;//	字典名称
            dicts_type_code: string;//	字典英文标识
            remarks: string;//	备注
        },
        [systemManageApi.dictsDelete]: {

        },
        [systemManageApi.dictsDetailFindByAll]: {
            id: number;//	字典详情ID
            dicts_type_code: string;//	字典英文标识
            dicts_tag: string;//	字典标签
            dicts_value: string;//	字典值
            status: number;//	状态
            remarks: string;//	备注
        }
        [systemManageApi.dictsDetailUpdate]: {}
        [systemManageApi.dictsDetailDelete]: {}
        [systemManageApi.dictsDetailSave]: {}

        [systemManageApi.adminUserClearMFA]: {}
        [systemManageApi.rolePermsList]: {}
    }
}

type MappedResponseDataType<T extends systemManageApi> = {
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

export async function requestGameManageInfo<T extends systemManageApi>(port: T, data: requsetDataType[T]): Promise<MappedResponseDataType<T>[T]> {
    let params: Partial<requsetDataType[T]> = {};
    Object.keys(data).forEach((_key) => {
        const key = _key as keyof typeof data;
        if ((data as any)[key] !== '') {
            params[key] = data[key];
        }
    });
    switch (port) {
        case systemManageApi.rolePermsList:
        case systemManageApi.adminUserFindPage:
        case systemManageApi.adminFindByKey:

        case systemManageApi.roleFindPage:
        case systemManageApi.roleFindByKey:

        case systemManageApi.departmentFindPage:
        case systemManageApi.departmentFindByKey:

        case systemManageApi.menusFindPage:
        case systemManageApi.menusFindByKey:
        case systemManageApi.menusFindAll:

        case systemManageApi.dictsFindPage:
        case systemManageApi.dictsFindByKey:
            return request.get({ url: `/api/${port}`, params });
        case systemManageApi.adminUserSave:
        case systemManageApi.adminUserUpdate:
        case systemManageApi.adminUserDelete:
        case systemManageApi.adminUserUpdateDepartmentId:
        case systemManageApi.adminUserUpdateRoleIds:

        case systemManageApi.roleSave:
        case systemManageApi.roleUpdate:
        case systemManageApi.roleDelete:
        case systemManageApi.roleUpdateUserMenus:

        case systemManageApi.departmentSave:
        case systemManageApi.departmentUpdate:
        case systemManageApi.departmentDelete:

        case systemManageApi.menusSave:
        case systemManageApi.menusUpdate:
        case systemManageApi.menusDelete:

        case systemManageApi.dictsSave:
        case systemManageApi.dictsUpdate:
        case systemManageApi.dictsDelete:

        case systemManageApi.dictsDetailUpdate:
        case systemManageApi.dictsDetailDelete:
        case systemManageApi.dictsDetailSave:

        case systemManageApi.adminUserClearMFA:
            return request.post({ url: `/api/${port}`, params });
        case systemManageApi.dictsDetailFindByAll:
            let { current, pageSize, ...info } = params as { current?: number; pageSize?: number;[key: string]: any };
            console.log(info);
            return request.get({ url: `/api/${port}`, params: info });
        default:
            throw new Error(`Unsupported API endpoint: ${port}`);
    }
}
