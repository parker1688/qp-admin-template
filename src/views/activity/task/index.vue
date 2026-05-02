<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="商户名称" prop="merchant_name" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="任务名称" prop="name" class="w-[280px]">
                    <el-input v-model='formData.name' placeholder='请输入任务名称' clearable />
                </el-form-item>
                <el-form-item label="任务状态" prop="status" class="w-[280px]">
                    <el-select v-model="formData.status">
                        <el-option label="全部状态" :value="0" />
                        <el-option label="进行中" :value="1" />
                        <el-option label="已结束" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label="时间" class="w-[380px]">
                    <el-date-picker type="datetimerange" start-placeholder="活动开始时间" end-placeholder="活动结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <br>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd()" v-perms="['activity:task:add']">添加</el-button>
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
                    <el-button v-perms="['activity:task:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名" prop="merchant_name" width="180" />
                    <el-table-column label="任务类型" :formatter="formatTaskType" width="180" />
                    <el-table-column label="任务目标" prop="subtype" :formatter="formatSubType" width="180" />
                    <el-table-column label="任务名称" prop="name" width="180" />
                    <el-table-column label="排序" prop="sort" width="100" />
                    <el-table-column label="开启状态" prop="status" width="120">
                        <template #default="{ row }">
                            {{ row.status === 1 ? '进行中' : '已结束' }}
                        </template>
                    </el-table-column>
                    <el-table-column label="任务周期" prop="cycle" :formatter="formatType" width="100" />
                    <!-- <el-table-column label="任务简介" prop="intro" width="100" />
                    <el-table-column label="任务详情" prop="detail" width="100" /> -->
                    <el-table-column label="任务额度" prop="amount" width="100" />
                    <el-table-column label="奖励额度" prop="bonus_amount" width="100" />
                    <!-- <el-table-column label="参与游戏" prop="game_type" width="100" />
                    <el-table-column label="参与厂商" prop="venue_code" width="100" /> -->
                    <el-table-column label="充值渠道" prop="channel_code" width="100" />
                    <el-table-column label="任务开始时间" prop="start_at" width="180" />
                    <el-table-column label="任务结束时间" prop="end_at" width="180" />
                    <!-- <el-table-column label="展示开始时间" prop="" width="180" />
                    <el-table-column label="展示结束时间" prop="" width="180" /> -->
                    <el-table-column label="创建人" prop="create_by" width="180" />
                    <el-table-column label="创建时间" prop="create_time" width="180" />
                    <el-table-column label="更新人" prop="update_by" width="180" />
                    <el-table-column label="更新时间" prop="update_time" width="180" />
                    <el-table-column label="操作" width="250" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['activity:task:edit']" size="small"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" v-perms="['activity:task:del']" size="small"
                                @click="handleDelete(row.id)">
                                删除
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
    </div>
</template>

<script lang="ts" setup name="admin">
import { activityApi, requestGameManageInfo } from "@/api/activity";
import { gameManageApi, requestGameManageInfo as requestMerchantInfo } from '@/api/gameManage'
import EditPopup from "./edit.vue";
import feedback from "@/utils/feedback";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
import { formatter } from "element-plus";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([])
const dateRange = ref<[Date | null, Date | null]>([null, null]);


const formData = reactive<requsetDataType[activityApi.dailyTaskFindPage]>({
    merchant_code: "",//	商户code
    name: "",//	任务名称
    status: 0,//	任务状态（1 进行中；2 已结束）
    startAt: "",//	任务开始时间
    endAt: "",//	任务结束时间
    groupid: ""//	任务分组id
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.dailyTaskFindPage, data),
    params: formData
});

const getFcMerchantLists = async () => {
    const res = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 500 })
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
    addExcel(selectExportArr.value, '任务管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "组ID",
    merchant_code: "商户code",
    merchant_name: "商户名称",
    type: "任务大类",
    subtype: "任务目标",
    name: "任务名称",
    sort: "排序",
    intro: "任务简介",
    detail: "任务详情",
    amount: "任务额度",
    bonus_amount: "奖励额度",
    game_type: "参与游戏",
    venue_code: "参与厂商",
    channel_code: "充值渠道",
    start_at: "任务开始时间",
    end_at: "任务结束时间",
    create_time: "创建时间",
    create_by: "创建者",
    update_time: "修改时间",
    update_by: "更新者",
    status: "状态",
}


const formatTaskType = (cell: any) => {
    switch (cell.type) {
        case 1: return '每日任务';
        case 2: return '充值任务';
        case 3: return '电子任务';
        case 4: return '棋牌任务';
        case 5: return '捕鱼任务';
        case 6: return '体育任务';
    }
}
const formatSubType = (cell: any) => {
    switch (cell.subtype) {
        case 1: return '累计充值';
        case 2: return '累计投注';
        case 3: return '累计亏损';
        case 4: return '累计盈利';
    }
}

const formatType = (cell: any) => {
    switch (cell.cycle) {
        case 0: return '永久';
        case 1: return '自然日';
        case 2: return '自然周';
        case 3: return '自然月';
    }
}


const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const handleAdd = async (_index?: number, _row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.merchant_code = "";
    formData.name = "";
    formData.status = undefined;
    formData.startAt = "";
    formData.endAt = "";
    dateRange.value = [null, null];
    getLists();
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    await requestGameManageInfo(activityApi.dailyTaskFindPage, { current: 1, pageSize: 100, groupid: data.groupid }).then((res) => {
        let list = res.data.sort((a, b) => { return a.sort - b.sort });
        let info = list.find(item => item.id == data.id);
        if (info) {
            info.multilist = [];
            for (const val of list) {
                info.multilist.push({
                    id: val.id,
                    sort: val.sort,
                    amount: val.amount,
                    bonus_amount: val.bonus_amount,
                });
            }
        }
        editRef.value?.setFormData(info);
    })
}
const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.dailyTaskDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};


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
    getLists();
});
</script>
