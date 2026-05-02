<template>
  <div class="admin">
    <el-descriptions :column="3" border class="mt-4">
      <el-descriptions-item label="用户ID" label-align="right" align="right">{{ userInfo.user_id }}
        <!-- <el-button plain type="warning" @click="updateUserStatusBut(1)">禁用</el-button>
        <el-button type="danger" plain @click="updateUserStatusBut(0)">解封</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="昵称" label-align="right" align="right">{{ userInfo.nick_name }}
        <!-- <el-button plain type="warning" @click="updateUserStatusBut(1)">禁用</el-button>
        <el-button type="danger" plain @click="updateUserStatusBut(0)">解封</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="用户名" label-align="right" align="right">{{ userInfo.user_name }}
        <!-- <el-button type="danger" plain>重置</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="注册姓名" label-align="right" align="right">{{ userInfo.real_name }}
        <el-button type="danger" @click="openDialog(1)" v-perms="['userManage:userDdetails:edit']" plain>修改</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="手机号" label-align="right" align="right">{{ userInfo.tel || "未绑定" }}
        <el-button type="danger" v-perms="['userManage:userDdetails:check']" @click="resetTel" plain>重置</el-button>
      </el-descriptions-item>
      <!-- <el-descriptions-item label="支付宝姓名" label-align="right" align="right">{{ userInfo.alipay_realname }}</el-descriptions-item>
      <el-descriptions-item label="支付宝账户" label-align="right" align="right">{{ userInfo.alipay }}
        <el-button plain type="danger">禁用</el-button>
        <el-button type="success" plain>解除</el-button>
      </el-descriptions-item> -->
      <el-descriptions-item label="性别" label-align="right" align="right">{{ userInfo.sex == 1 ? '男' : '女'
      }}</el-descriptions-item>

      <el-descriptions-item label="所属商户" label-align="right" align="right">{{ userInfo.merchant_code
      }}</el-descriptions-item>
      <el-descriptions-item label="注册IP" label-align="right" align="right">
        {{ userInfo.register_ip }}
        <!-- <el-button plain type="danger">禁用</el-button>
        <el-button type="success" plain>解除</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="设备码" label-align="right" align="right">
        {{ userInfo.regist_visitor_id }}
        <!-- <el-button plain type="danger">禁用</el-button>
        <el-button type="success" plain>解除</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="封号" label-align="right" align="right">
        {{ userInfo.login_status == 0 ? "未封号" : "已封号" }}
        <el-button plain type="danger" v-perms="['userManage:userDdetails:check']" :disabled="userInfo.login_status == 1"
          @click="updateUserStatusBut(1)">禁用</el-button>
        <el-button type="success" v-perms="['userManage:userDdetails:check']" :disabled="userInfo.login_status == 0" @click="updateUserStatusBut(0)"
          plain>解除</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="最后登录IP" label-align="right" align="right">{{ userInfo.last_login_ip }}
        <!-- <el-button plain type="danger">禁用</el-button>
        <el-button type="success" plain>解除</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="注册时间" label-align="right" align="right">{{ userInfo.create_time
      }}</el-descriptions-item>
      <el-descriptions-item label="推广ID" label-align="right" align="right">{{
        userInfo.agent_invite_code }}
        <el-button type="danger" @click="openDialog(2)" v-perms="['userManage:userDdetails:edit']" plain>修改</el-button></el-descriptions-item>
      <el-descriptions-item label="总充值" label-align="right" align="right">{{ userInfo.recharge_amount
      }}</el-descriptions-item>
      <el-descriptions-item label="VIP等级" label-align="right" align="right">{{ userInfo.level }}
        <!-- <el-button type="success" plain>修改</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="生日日期" label-align="right" align="right">{{ userInfo.birthday }}
        <!-- <el-button type="success" plain>修改</el-button> -->
      </el-descriptions-item>
      <el-descriptions-item label="邮箱" label-align="right" align="right">{{ userInfo.email }}
      </el-descriptions-item>
      <el-descriptions-item label="历史福利领取数" label-align="right" align="right">{{ userInfo.promotion_amount }}
      </el-descriptions-item>
      <el-descriptions-item label="总输赢" label-align="right" align="right">{{ userInfo.win_amount }}
      </el-descriptions-item>
      <el-descriptions-item label="返水总数" label-align="right" align="right">{{ userInfo.rebate_amount }}
      </el-descriptions-item>
      <el-descriptions-item label="总提现" label-align="right" align="right">{{ userInfo.withdrawal_amount }}
      </el-descriptions-item>
      <el-descriptions-item label="总有效投注" label-align="right" align="right">{{ userInfo.valid_betamount }}
      </el-descriptions-item>
    </el-descriptions>
    <edit-popup v-if="showEdit" ref="editRef" @success="getUserInfoBut" @close="showEdit = false" />
  </div>
</template>

<script lang="ts" setup name="user">
// import { getUserInfo, updateUserInfoStatus } from "@/api/user";
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import feedback from "@/utils/feedback";
import type { ComponentSize } from 'element-plus';
import EditPopup from "./edit.vue";
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const userId = ref('')
const showEdit = ref(false);
const userInfo = ref<responseDataType[userManageApi.fcUserMaterialFindByKey]>({
  user_id: "",//	用户id
  user_name: "",//	用户名
  nick_name: "",//	用户名字昵称
  real_name: "",
  currency: "",//	货币类型
  total_amount: 0,//	总金额
  ava_amount: 0,//	可用金额
  fronzen_amount: 0,//	冻结金额
  is_lock: 2,//	钱包状态 1禁用 2正常
  is_withdraw: 1,//	是否可提款 1:可以 2:不可以
  is_bonus: 1,//	是否可领取福利 1:可以 2:不可以
  tel: "",//	手机号码
  parent_id: "",//	上级Id
  agent_id: "",//	代理Id
  agent_name: "",//	代理账号
  sex: 1,//	性别, 1:男 2: 女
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
  recharge_amount: 0, //总充值
  withdrawal_amount: 0, //总提现
  win_amount: 0, //总输赢
  valid_betamount: 0, //总有效投注
  rebate_amount: 0, //总返水金额
  promotion_amount: 0, //总福利
})
const getUserInfoBut = async () => {
  let data = {
    user_id: userId.value
  }
  await requestGameManageInfo(userManageApi.fcUserMaterialFindByKey, data).then((res) => {
    userInfo.value = res.data[0];
  })
}

const openDialog = async (type: number) => {
  showEdit.value = true;
  await nextTick();
  // console.log(type);
  editRef.value?.open(type, userId.value);
}

const resetTel = async () => {
  await feedback.confirm("是否重置手机号？");
  await requestGameManageInfo(userManageApi.fcUserMaterialClearTel, {
    user_id: userId.value,
  });
  feedback.msgSuccess("重置成功");
  getUserInfoBut();
}

const updateUserStatusBut = async (num: number) => {
  await feedback.confirm(num == 0 ? "是否解封用户" : "是否禁用用户？");
  await requestGameManageInfo(userManageApi.fcUserMaterialUpdateStatus, {
    user_id: userId.value,
    login_status: num,
  });
  feedback.msgSuccess("禁用成功");
  getUserInfoBut();
}
const size = ref<ComponentSize>('default')
const open = (item: any) => {
  userId.value = item
  getUserInfoBut();
}


defineExpose({
  open
})
</script>
