<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop='user_id' label="推广ID" class="w-[280px]">
                    <el-input v-model="formData.user_id" placeholder="用户id" clearable />
                </el-form-item>
                <el-form-item class="w-[400px]" label="时间">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">搜索</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-space class="mt-[20px] ml-[20px]" wrap>
            <el-text class="mx-1">暂无地方第三方游戏记录</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <el-button type="primary" @click="deriveExport" v-perms="[]">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                生成EXCEL
            </el-button>
        </el-space>
        <div class="mt-4">
            <el-card class="!border-none" shadow="never">
                <el-table :ref="tableRef" :data="pager.lists" height="auto" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户" prop="venue_code" width="120" />
                    <el-table-column label="推广ID" prop="merchant_name" width="120" />
                    <el-table-column label="落地页访问次数" prop="user_id" width="180" />
                    <el-table-column label="落地页下载次数" prop="user_id" width="180" />
                    <el-table-column label="安装启动次数" prop="user_id" width="180" />
                    <el-table-column label="访问后注册认识" prop="user_id" width="180" />
                    <el-table-column label="访问注册率" prop="user_id" width="180" />
                    <el-table-column label="访问下载率" prop="user_id" width="180" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { USER_KEY } from "@/enums/cacheEnums";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from "@/stores/modules/user";
import cache from "@/utils/cache";
import { formatDate } from "@/utils/util";
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const formData = reactive({
    merchant_code: '',
    user_id: '',
});

const { pager, getLists } = usePaging({
    fetchFun: (data) =>new Promise<void>((resolve, reject) => {
        
    }),
    params: formData,
});

const resetParams = () => {
    dateRange.value = [null, null];
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const getFcVenueLists = async () => { // 新增函数
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    // if (val) {
    //     formData.startAt = formatDate(val[0]);
    //     formData.endAt = formatDate(val[1]);
    // } else {
    //     formData.startAt = '';
    //     formData.endAt = '';
    // }
};


const handleOpenVideo = async (data: requsetDataType[statisticsApi.fcBetRecordPlayback]) => {
    await requestGameManageInfo(statisticsApi.fcBetRecordPlayback, data).then((res) => {
        if (res.data)
            window.open(res.data.join(""));
    });

};

const formatGameType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        "chess": '棋牌',
        "elecgame": '电游',
        "live": '真人',
        "sport": '体育',
        "esport": '电竞',
        "lottery": '彩票',
        "fish": '捕鱼',
    };
    return gameTypeMap[cellValue] || '未知类型';
}


const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[statisticsApi.fcBetRecordFindPage][]) => {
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
    addExcel(selectExportArr.value, '注单查询', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "主键id",
    user_id: "用户id",
    user_name: "用户名",
    account: "账号",
    player_name: "游戏用户名",
    order_sn: "游戏订单号",
    game_code: "游戏code码",
    bet_amount: "投注金额",
    valid_betamount: "有效投注金额",
    net_amount: "输赢金额",
    bet_time: "下注时间",
    settlement_time: "结算时间",
    third_bettime: "三方下注时间",
    third_settlementtime: "三方结算时间",
    game_type: "游戏类型",
    game_name: "游戏名称",
    venue_code: "场馆名称",
    table_id: "牌桌号",
    odds_type: "赔率类型",
    version: "版本",
    create_time: "创建时间",
    create_by: "创建人",
}

onMounted(() => {
    // getLists();
    getFcVenueLists();
});
</script>

<style scoped>
.fixed-card {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 280px;
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
}

.stats-container {
    padding: 12px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
    font-size: 14px;
}

.label {
    color: #606266;
    margin-right: 15px;
}

.value {
    color: #409eff;
    font-weight: 600;
    width: 80px;
    text-align: right;
}
</style>