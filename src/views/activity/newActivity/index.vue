<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item label="商户名称" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动名称" prop="title" class="w-[280px]">
                    <el-input v-model='formData.title' placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="活动状态" prop="status" class="w-[280px]">
                    <el-select v-model="formData.status">
                        <el-option label="开启" :value="1" />
                        <el-option label="关闭" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动类型" prop="promotion_type" class="w-[280px]">
                    <el-select v-model="formData.promotion_type">
                        <!-- <el-option label="限时活动" :value="1" />
                        <el-option label="存款活动" :value="2" />
                        <el-option label="日常活动" :value="3" /> -->
                        <el-option label="新会员专区" :value="4" />
                        <el-option label="热门活动" :value="5" />
                        <el-option label="电子优惠" :value="6" />
                        <el-option label="棋牌优惠" :value="7" />
                        <el-option label="捕鱼优惠" :value="8" />
                        <el-option label="视讯优惠" :value="9" />
                        <el-option label="安装引导" :value="10" />
						<el-option label="回血包" :value="11" />
						<el-option label="红包雨" :value="12" />
                    </el-select>
                </el-form-item>
                <!-- <el-form-item label="时间"  class="w-[380px]">
                    <el-date-picker type="datetimerange" start-placeholder="活动开始时间" end-placeholder="活动结束时间"
                        v-model="dateRange" @change="handleDateChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
</el-date-picker>
</el-form-item> -->
                <br>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd()"
                            v-perms="['activity:newActivity:add']">添加</el-button>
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
                    <!-- <el-button v-perms="['userManage:user:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button> -->
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名" prop="merchant_code" :formatter="formatShopNameType" width="120" />
                    <el-table-column label="活动类型" prop="promotion_type" width="120" />
                    <el-table-column label="类型名称" prop="promotion_type" width="120">
                        <template #default="{ row }">
                            {{ activityType[row.promotion_type] }}
                        </template>
                    </el-table-column>
                    <el-table-column label="活动名称" prop="title" width="" />
                    <el-table-column label="活动排序" prop="sort" width="120" />
                    <el-table-column label="活动状态" prop="status" width="120">
                        <template #default="{ row }">
                            {{ row.status == 1 ? "开启" : "关闭" }}
                        </template>
                    </el-table-column>
                    <el-table-column label="开启状态" prop="status" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                v-perms="['activity:newActivity:check']" inactive-text="禁用" :active-value="1"
                                :inactive-value="2" v-model="row.status" @change="handleSwitchState(row)" />
                        </template>
                    </el-table-column>
                    <!-- <el-table-column label="活动开始时间" prop="start_time" width="120" />
                    <el-table-column label="活动结束时间" prop="end_time" width="120" /> -->
                    <el-table-column label="创建人" prop="create_by" width="120" />
                    <el-table-column label="创建时间" prop="create_time" width="" />
                    <el-table-column label="更新人" prop="update_by" width="" />
                    <el-table-column label="更新时间" prop="update_time" width="" />
                    <el-table-column label="操作" width="280" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['activity:newActivity:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <!-- <el-button type="primary" size="small" @click="">
                                重启活动
                            </el-button> -->
                            <el-button type="danger" size="small" v-perms="['activity:newActivity:del']"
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
import { list, detail } from "@/api/user";
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import * as gameManage from "@/api/gameManage";
import { formatDate } from '@/utils/util'
import { requestGameManageInfo, activityApi } from "@/api/activity";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const isInitialized = ref(false);

const formData = reactive<requsetDataType[activityApi.fcPromotionInfoFindPage]>({
    promotion_type: undefined, // 活动类型 1热门活动 2新会员专属 3电子活动 4棋牌活动 5捕鱼活动 6安装引导
    status: undefined, // 活动状态 1:开启 2: 关闭
    title: "", // 活动名称，模糊查询
    startAt: "", // 活动开始时间
    endAt: "", // 活动结束时间
    merchant_code: "",
});
const activityType: string[] = ["", "", "", "", "新会员专区", "热门活动", "电子优惠", "棋牌优惠", "捕鱼优惠", "视讯优惠", "安装引导","回血包","红包雨"];

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.fcPromotionInfoFindPage, data),
    params: formData
});

const handleDateChange = (val: [Date, Date] | null) => {
    if (val) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const handleAdd = async (_index?: number, _row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

const handleSwitchState = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        isInitialized.value = false;
        await requestGameManageInfo(activityApi.fcPromotionInfoUpdateStatus, {
            id: row.id,
            status: row.status,
        }).then(() => {
            feedback.msgSuccess("状态更新成功")
            getLists().then(() => {
                isInitialized.value = true;
            });
        })
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.promotion_type = undefined;
    formData.status = undefined;
    formData.title = "";
    formData.startAt = "";
    formData.endAt = "";
    dateRange.value = [null, null];
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.fcPromotionInfoDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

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
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>
