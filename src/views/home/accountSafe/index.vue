<template>
    <div class="admin">
        <el-descriptions :column="3" direction="vertical" border class="mt-4">
            <el-descriptions-item label="用户昵称" label-align="center" align="center">{{ (useUserStore() as any).loginInfo.Nickname }}
            </el-descriptions-item>
            <!-- <el-descriptions-item label="联系方式" label-align="center" align="center">{{ (useUserStore() as any).mobile }}
                <el-button type="danger" @click="handleAdd(1)">修改</el-button>
            </el-descriptions-item> -->
            <el-descriptions-item label="所属部门" label-align="center" align="center">{{ (useUserStore() as any).department }}
            </el-descriptions-item>
            <el-descriptions-item label="密码" label-align="center" align="center">{{ "*********" }}
                <el-button type="danger" @click="handleAdd(0)">修改</el-button>
            </el-descriptions-item>
            <el-descriptions-item label="登录ip" label-align="center" align="center">{{ (useUserStore() as any).login_ip }}
            </el-descriptions-item>
            <el-descriptions-item label="所属商户" label-align="center" align="center">{{ (useUserStore() as any).loginInfo.MerchantNames }}
            </el-descriptions-item>
        </el-descriptions>
        <edit-popup v-if="showEdit" ref="editRef" @success="" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="user">
import type { ComponentSize } from 'element-plus';
import EditPopup from "./edit.vue";
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import useUserStore from "@/stores/modules/user";

const userId = ref('')
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();


const userInfo = ref<responseDataType[userManageApi.fcUserMaterialFindByKey]>({
    user_id: "",//	用户id
    user_name: "",//	用户名
    real_name: "",//	用户姓名
    nick_name: "",//	用户名字昵称
    currency: "",//	货币类型
    total_amount: 0,//	总金额
    ava_amount: 0,//	可用金额
    fronzen_amount: 0,//	冻结金额
    is_lock: 0,//	钱包状态 1禁用 2正常
    is_withdraw: 0,//	是否可提款 1:可以 2:不可以
    is_bonus: 0,//	是否可领取福利 1:可以 2:不可以
    tel: "",//	手机号码
    parent_id: "",//	上级Id
    agent_id: "",//	代理Id
    agent_name: "",//	代理账号
    sex: 0,//	性别, 1:男 2: 女
    email: "",//	电子邮箱
    qq: "",//	qq号
    wx: "",//	微信
    alipay: "",//	支付宝
    alipay_realname: "",//	支付宝姓名
    address: "",//	地址信息
    birthday: "",//	生日
    level: "",//	用户等级
    vip: "",//	vip显示
    avatar: "",//	头像路径
    last_login_ip: "",//	最后登录IP
    register_ip: "",//	第一次注册IP
    visitor_id: "",//	最后登录的mac 地址
    regist_visitor_id: "",//	注册的mac地址
    merchant_code: "",//	商户code
    create_time: "",//	注册创建时间
    update_time: "",//	修改时间
    login_status: 0,//	0正常 1禁止
    agent_invite_code: "",//	代理邀请码
    recharge_amount: 0,//总充值
    withdrawal_amount: 0,//总提现
    win_amount: 0,//总输赢
    valid_betamount: 0,//总有效投注
    rebate_amount: 0,//总返水金额
    promotion_amount: 0,//总福利
})

const size = ref<ComponentSize>('default')
const handleAdd = async (val: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open(val);
}


onMounted(() => {
});


defineExpose({
    open
})
</script>