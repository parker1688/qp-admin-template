<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="场馆名" prop="venue_code" class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.venue_code">
                        <el-option v-for="item in fcVenueLists" :key="item.venue_code" :label="item.venue_name"
                            :value="item.venue_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="game_type" label="游戏类型" class="w-[280px]">
                    <el-select v-model="formData.game_type" placeholder="游戏类型">
                        <el-option label="棋牌" value="chess" />
                        <el-option label="电游" value="elecgame" />
                        <el-option label="真人" value="live" />
                        <el-option label="体育" value="sport" />
                        <el-option label="电竞" value="esport" />
                        <el-option label="彩票" value="lottery" />
                        <el-option label="捕鱼" value="fish" />
                    </el-select>
                </el-form-item>
                <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="用户ID" prop="user_id" class="w-[280px]">
                    <el-input v-model='formData.user_id' placeholder="请输入用户ID" clearable />
                </el-form-item>
                <el-form-item label="时间" class="w-[380px]">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        搜索
                    </el-button>
                    <el-button type="primary" @click="handleRestParams">
                        重置
                    </el-button>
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
                    <el-button v-perms="['cfgLst:BonusRecords:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="用户ID" prop="user_id" width="" />
                    <el-table-column label="用户名" prop="user_name" width="" />
                    <el-table-column label="场馆" prop="venue_code" width=""
                        :formatter="(row: any) => fcVenueLists.find(item => item.venue_code == row.venue_code)?.venue_name" />
                    <el-table-column label="游戏类型" prop="game_type" :formatter="(row: any) => gameTypeMap[row.game_type]"
                        width="" />
                    <el-table-column label="返水比例" prop="bonus_rate" width=""
                        :formatter="(row: any) => `${row.bonus_rate}%`" />
                    <el-table-column label="历史累计打码量" prop="his_bet_amount" width="" />
                    <el-table-column label="场馆打码量" prop="bet_amount" width="" />
                    <el-table-column label="批次打码量" prop="batch_bet_amount" width="" />
                    <el-table-column label="返水数量" prop="bonus_amount" width="" />
                    <el-table-column label="领取时间" prop="create_time" width="" />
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
import { formatDate } from "@/utils/util";
import { requestGameManageInfo, cfgListApi } from "@/api/cfgList";
import * as gameManage from "@/api/gameManage";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const dateRange = ref<[Date | null, Date | null]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const showEdit = ref(false);
const formData = reactive<requsetDataType[cfgListApi.fcUserRebateRecordsFindPage]>({
    user_id: "",//	用户 id
    user_name: "",//	用户 name
    venue_code: "",//	场馆 code
    game_type: "",//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
    merchant_code: "",//	商户code
    startAt: formatDate(dateRange.value[0]),//	开始时间
    endAt: formatDate(dateRange.value[1]),//	结束时间
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(cfgListApi.fcUserRebateRecordsFindPage, data),
    params: formData,
    pageSize: 20
});

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.user_id = "";
    formData.user_name = "";
    formData.venue_code = "";
    formData.game_type = "";
    formData.merchant_code = "";
    formData.startAt = "";
    formData.endAt = "";
    dateRange.value = [null, null];
    getLists();
}

const gameTypeMap: { [key: string]: string } = {
    "chess": '棋牌',
    "elecgame": '电游',
    "live": '真人',
    "sport": '体育',
    "esport": '电竞',
    "lottery": '彩票',
    "fish": '捕鱼',
};

const handleDateChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const getFcVenueLists = async () => { // 新增函数
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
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
    addExcel(selectExportArr.value, '返水记录表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    user_id: "用户id",
    user_name: "用户name",
    level: "用户等级",
    venue_code: "场馆",
    game_type: "游戏类型",
    batch_bet_amount: "批次打码量",
    his_bet_amount: "历史累计打码量",
    bet_amount: "场馆打码量",
    bonus_rate: "返水比例",
    bonus_amount: "返水金额",
    rebate_type: "发放类型",
    status: "状态",
    remarks: "备注",
    merchant_code: "商户code",
    create_by: "创建人",
    update_by: "修改人",
    create_time: "创建时间",
    update_time: "修改时间",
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
    getFcVenueLists();
});
</script>
