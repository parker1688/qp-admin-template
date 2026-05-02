<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="IP地址" prop="register_ip">
                    <el-input v-model='formData.register_ip' class="w-[200px]" placeholder='请输入IP地址' clearable />
                </el-form-item>
                <el-form-item label="注册设备码" prop="regist_visitor_id">
                    <el-input v-model='formData.regist_visitor_id' class="w-[200px]" placeholder='请输入注册设备码' clearable />
                </el-form-item>
                <el-form-item label="姓名" prop="real_name">
                    <el-input v-model='formData.real_name' class="w-[200px]" placeholder='请输入姓名' clearable />
                </el-form-item>
                <el-form-item label="手机号" prop="tel">
                    <el-input v-model='formData.tel' class="w-[200px]" placeholder='请输入手机号' clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                    </div>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-loading="" class="mt-4 !border-none" shadow="never">
            <div class="flex">
                <div class="mt-1 mr-4">共有数据记录 {{ pager.count }}条
                    <el-button type="primary" @click="handleRefresh" :loading="isRefreshing">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table :data="pager.lists" ref="tableRef" >
                    <el-table-column label="用户ID" prop="user_id" width="120" />
                    <el-table-column label="用户名" prop="user_name" width="160" />
                    <el-table-column label="真实姓名" prop="real_name" width="120" />
                    <el-table-column label="手机号" prop="tel" width="120" />
                    <el-table-column label="注册时间" prop="create_time" width="" />
                    <el-table-column label="最后登录时间" prop="last_login_time" width="" />
                    <el-table-column label="注册机器" prop="regist_visitor_id" width="" />
                    <el-table-column label="账号状态" prop="login_status" :formatter="statusName" width="120" />
                    <el-table-column label="注册ip" prop="register_ip" width="160" />
                    <el-table-column label="最后登录ip" prop="last_login_ip" width="160" />
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail } from "@/api/user";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import { requestGameManageInfo, userManageApi } from "@/api/userManage";


const formData = reactive<requsetDataType[userManageApi.fcUserMaterialRepeat]>({
    tel: "",//	手机号码
    real_name: "",//	真实姓名
    last_login_ip: "",//	最后登录IP
    register_ip: "",//	第一次注册IP
    regist_visitor_id: "",//	注册的mac 地址
    merchant_code: "",//	商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(userManageApi.fcUserMaterialRepeat, data),
    params: formData
});

const handleSeach = async () => {
    getLists();
}

const statusName = (row: any) => {
    switch (row.login_status) {
        case 0:
            return '未封停';
        case 1:
            return '封停';
    }
};

const handleRestParams = async () => {
    formData.tel = "";
    formData.real_name = "";
    formData.last_login_ip = "";
    formData.register_ip = "";
    formData.regist_visitor_id = "";
    formData.merchant_code = "";
    getLists();
}

const isRefreshing = ref(false);

const handleRefresh = async () => {
    isRefreshing.value = true;
    try {
        await getLists();
    } finally {
        isRefreshing.value = false;
    }
};

onMounted(() => {
    getLists();
});
</script>
