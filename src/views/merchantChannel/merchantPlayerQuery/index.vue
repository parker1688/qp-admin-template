<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="商户名称" prop="merchant_name">
                    <!-- <el-select class="w-[280px]" placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select> -->
                </el-form-item>
                <el-form-item label="注册IP">
                    <el-input v-model='formData.merchant_code' class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="玩家ID">
                    <el-input v-model='formData.merchant_code' class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="玩家账号">
                    <el-input v-model='formData.merchant_code' class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="绑定手机号">
                    <el-input v-model='formData.merchant_code' class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="注册时间" prop="cron_type">
                    <el-select class="w-[280px]">
                        <el-option label="已启动" :value="1" />
                        <el-option label="待开启" :value="2" />
                        <el-option label="已关闭" :value="3" />
                    </el-select>
                </el-form-item>
                <el-form-item label="时间">
                    <daterange-picker class="w-[280px]" />
                </el-form-item>
                <br>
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
                    <el-button v-perms="['activity:shortMessageManagement:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="玩家ID" prop="create_time" width="120" />
                    <el-table-column label="玩家账号" width="120" />
                    <el-table-column label="商户名称" prop="cron_type" width="120" />
                    <el-table-column label="账号类型" prop="merchant_code" width="120" />
                    <el-table-column label="VIP等级" prop="content" width="120" />
                    <el-table-column label="状态" prop="content" width="120" />
                    <el-table-column label="注册IP" prop="content" width="120" />
                    <el-table-column label="最后登录IP" prop="content" width="120" />
                    <el-table-column label="注册时间" prop="content" width="120" />
                    <el-table-column label="最后登录时间" prop="content" width="120" />
                    <el-table-column label="设备" prop="content" width="120" />
                    <el-table-column label="账号有效" prop="content" width="120" />
                    <el-table-column label="可提款" prop="content" width="120" />
                    <el-table-column label="可领福利" prop="content" width="120" />
                    <el-table-column label="标签" prop="content" width="120" />
                    <el-table-column label="操作" width="280" fixed="right">
                        <template #default="{ row }">
                            <el-button type="danger" size="small" @click="handleDelete(row.id)">
                                标签
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination @change="" />
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail } from "@/api/user";
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = ref([]); // 新增变量

const selectedChange = async (it: any) => {
}

const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "重置成功", value: 0 },
    { label: "提现成功", value: 1 },
    { label: "系统消息", value: 2 },
    { label: "全部", value: 3 },
]);

const formData = reactive<requsetDataType[`fcSiteMessage/findPage`]>({
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => new Promise<void>((resolve, reject) => {
        
    }),
    params: {}
});


const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: any) => {
    selectExportArr.value = data;
}

//批量导出xlsx
const deriveExport = async () => {
    const titleArr: string[] = [];
    if (selectExportArr.value.length <= 0) return;
    for (const key of Object.keys(selectExportArr.value[0])) {
        console.log(key)
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

}


const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleSeach = async () => {

}

const handleRestParams = async () => {

}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    // await requestGameManageInfo(`${PortName.fcSiteMessage}/${PortType.delete}`, { id: String(id) });
    feedback.msgSuccess("删除成功");
};

const getfcMerchantLists = async () => { // 新增函数
    // const res = await requestGameManageInfoWithData(`${PortName.fcMerchant}/${PortType.findPage}`, {});
    // fcMerchantLists.value = res;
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
    getfcMerchantLists();
});
</script>
