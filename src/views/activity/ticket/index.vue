<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item label="商户名称" prop="merchant_code" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="工单编号" prop="id" class="w-[280px]">
                    <el-input v-model='formData.id' placeholder='请输入工单编号' clearable />
                </el-form-item>
                <el-form-item label="工单类型" prop="bonus_type" class="w-[280px]">
                    <el-select v-model="formData.bonus_type">
                        <el-option v-for="item in flagLists" :key="item.bonus_type" :label="item.title"
                            :value="item.bonus_type" />
                    </el-select>
                </el-form-item>
                <el-form-item label="玩家ID" prop="user_id" class="w-[280px]">
                    <el-input v-model='formData.user_id' placeholder='请输入玩家ID' clearable />
                </el-form-item>
                <el-form-item label="状态" prop="status" class="w-[280px]">
                    <el-select v-model="formData.status">
                        <el-option label="待解决" :value="1" />
                        <el-option label="拒绝" :value="2" />
                        <el-option label="解决" :value="3" />
                    </el-select>
                </el-form-item>
                <el-form-item label="创建人" prop="create_by" class="w-[280px]">
                    <el-input v-model='formData.create_by' placeholder='请输入创建人' clearable />
                </el-form-item>
                <el-form-item label="解决人" prop="update_by" class="w-[280px]">
                    <el-input v-model='formData.update_by' placeholder='请输入解决人' clearable />
                </el-form-item>
                <el-form-item label="关键词" prop="remark" class="w-[280px]">
                    <el-input v-model='formData.remark' placeholder='请输入关键词' clearable />
                </el-form-item>
                <el-form-item label="提交时间" class="w-[380px]">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="解决时间" class="w-[380px]">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateOverRange" @change="handleOverDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <br>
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
                    <el-button v-perms="['activity:ticket:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
                <div class="button-group-spacing">
                    <el-button type="primary" @click="handleSeach">查询</el-button>
                    <el-button type="primary" @click="handleRestParams">重置</el-button>
                    <el-button type="primary" @click="() => handleAdd()" v-perms="['activity:ticket:add']">添加</el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="工单号" prop="id" width="180" />
                    <el-table-column label="商户名" prop="merchant_code" width="120" :formatter="formatShopNameType" />
                    <el-table-column label="玩家ID" prop="user_id" width="180" />
                    <el-table-column label="工单类型" prop="bonus_type" :formatter="formatFlagType" width="120" />
                    <el-table-column label="发放金额" prop="amount" width="120" />
                    <el-table-column label="流水倍数" prop="flow_multiple" width="120" />
                    <el-table-column label="打码金额" prop="flow_amount" width="120" />
                    <el-table-column label="申请备注" prop="remark" width="120" />
                    <el-table-column label="解决备注" prop="solve_remark" width="" />
                    <el-table-column label="创建人" prop="create_by" width="120" />
                    <el-table-column label="创建时间" prop="create_time" width="180" />
                    <el-table-column label="解决人" prop="update_by" width="120" />
                    <el-table-column label="解决时间" prop="update_time" width="180" />
                    <el-table-column label="状态" prop="status" width="120" :formatter="formatStatusType" />
                    <el-table-column label="操作" width="200" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="danger" v-perms="['activity:ticket:check']" size="small"
                                :disabled="row.status === 3 || row.status === 2" @click="handleRefuse(row.id)">
                                拒绝
                            </el-button>
                            <el-button type="success" v-perms="['activity:ticket:check']"
                                :disabled="row.status === 3 || row.status === 2" size="small"
                                @click="handleComplete(row.id)">
                                完成
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
        <tip-popup v-if="showTip" ref="tipRef" @success="getLists" @close="showTip = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail } from "@/api/user";
import EditPopup from "./edit.vue";
import TipPopup from "./tip.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import { requestGameManageInfo, activityApi } from "@/api/activity";
import * as gameManage from "@/api/gameManage";
import { formatDate } from "@/utils/util";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const dateOverRange = ref<[Date | null, Date | null]>([null, null]);

const showEdit = ref(false);
const showTip = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const tipRef = shallowRef<InstanceType<typeof TipPopup>>();
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([])
const flagLists = ref<responseDataType[activityApi.fcWelfareManageFindByKey][]>([]);


const formData = reactive<requsetDataType[activityApi.fcCustomerOrderFindPage]>({
    id: "",//	id，工单编号
    bonus_type: undefined,//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动6 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
    user_id: "",//	用户id
    remark: "",//	备注搜索
    create_by: "",//	创建人
    update_by: "",//	解决人
    status: 1,//	状态 1:待处理 2：拒绝 3：解决
    startAt: "",//	提交开始时间
    endAt: "",//	提交结束时间
    last_startAt: "",//	解决开始时间
    last_endAt: "",//	解决结束时间
    merchant_code: "",//	商户code
});

const handleDateChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const handleOverDateChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.last_startAt = formatDate(val[0]);
        formData.last_endAt = formatDate(val[1]);
    } else {
        formData.last_startAt = '';
        formData.last_endAt = '';
    }
};

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const formatFlagType = (cellValue: any) => {
    const merchant = flagLists.value.find((item) => item.bonus_type === cellValue.bonus_type);
    return merchant ? merchant.title : '';
}

const formatStatusType = (row: any, column: any) => {
    const statusTypes: { [key: number]: string } = {
        1: '待解决',
        2: '拒绝',
        3: '解决'
    };
    return statusTypes[row.status] || '未知状态';
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.fcCustomerOrderFindPage, data),
    params: formData
});

const handleAdd = async (_index?: number, _row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", fcMerchantLists.value, flagLists.value);
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.id = "";
    formData.bonus_type = undefined;
    formData.user_id = "";
    formData.remark = "";
    formData.create_by = "";
    formData.update_by = "";
    formData.status = undefined;
    formData.startAt = "";
    formData.endAt = "";
    formData.last_startAt = "";
    formData.last_endAt = "";
    formData.merchant_code = "";
    dateRange.value = [null, null];
    dateOverRange.value = [null, null];
    getLists();
}

const handleRefuse = async (id: string) => {
    showTip.value = true;
    await nextTick();
    tipRef.value?.open(2);
    tipRef.value?.setFormData(id);
};

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.fcBulletinDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
};

const handleComplete = async (id: string) => {
    showTip.value = true;
    await nextTick();
    tipRef.value?.open(3);
    tipRef.value?.setFormData(id);
};

const getflagLists = async () => {
    await requestGameManageInfo(activityApi.fcWelfareManageFindByKey, {}).then((res) => {
        flagLists.value = res.data;
    });
}

const getFcMerchantLists = async () => {
    const res = await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {
        current: 1,
        pageSize: 500
    })
    fcMerchantLists.value = res?.data || []
}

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
    addExcel(selectExportArr.value, '工单列表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    user_id: "用户id",
    user_name: "用户名字",
    amount: "发放金额",
    flow_multiple: "流水倍数",
    flow_amount: "所需流水",
    bonus_type: "交易类型",
    title: "工单类型名称",
    remark: "备注",
    solve_remark: "解决备注",
    create_by: "创建人",
    update_by: "解决人",
    status: "状态",
    create_time: "提交时间",
    update_time: "解决时间",
    merchant_code: "商户code",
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
    getFcMerchantLists();
    getflagLists();
    getLists();
});
</script>

<style scoped>
.button-group-spacing {
    margin-left: 26px;
    /* 设置间距 */
}
</style>