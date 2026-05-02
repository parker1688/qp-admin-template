<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item>
                    <tableList :list="tableTypeList" v-model="selectIndex" @tabChange="selectedChange" />
                </el-form-item>
                <br />
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop='user_id' label="用户id" class="w-[280px]">
                    <el-input v-model="formData.user_id" placeholder="用户id" clearable />
                </el-form-item>
                <el-form-item prop='user_name' label="用户名" class="w-[280px]">
                    <el-input v-model="formData.user_name" placeholder="用户名" clearable />
                </el-form-item>
                <el-form-item prop='order_sn' label="订单号" class="w-[280px]">
                    <el-input v-model="formData.order_sn" placeholder="订单号" clearable />
                </el-form-item>
                <el-form-item label="游戏类型" class="w-[280px]">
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
                <el-form-item label="场馆名" class="w-[280px]">
                    <el-select v-model="formData.venue_code" placeholder="场馆名">
                        <el-option v-for="item in fcVenueLists" :key="item.id" :label="item.venue_name"
                            :value="item.venue_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[400px]" label="投注时间">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="投注开始时间" end-placeholder="投注结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item class="w-[400px]" label="结算时间">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="结算开始时间" end-placeholder="结算结束时间"
                        v-model="overRange" @change="handleOverDateChange"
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
                    <el-button type="primary" @click="resetParams">重置</el-button>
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
            <el-button type="primary" @click="deriveExport" v-perms="['statistics:orderQuery:down']">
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
                    <el-table-column label="场馆名称" prop="venue_code" width="120" />
                    <el-table-column label="商户名" prop="merchant_name" width="120" />
                    <el-table-column label="用户id" prop="user_id" width="180" />
                    <el-table-column label="用户名" prop="user_name" width="180" />
                    <el-table-column label="账号" prop="account" width="180" />
                    <el-table-column label="游戏订单号" prop="order_sn" width="200" />
                    <el-table-column label="游戏code码" prop="game_code" width="100" />
                    <el-table-column label="投注金额" prop="bet_amount" width="100" />
                    <el-table-column label="有效投注金额" prop="valid_betamount" width="110" />
                    <el-table-column label="输赢金额" prop="net_amount" width="100" />
                    <el-table-column label="喜金奖励" prop="award_money" width="100" />
                    <el-table-column label="游戏类型" prop="game_type" width="100" :formatter="formatGameType" />
                    <el-table-column label="游戏名称" prop="game_name" width="180" />
                    <el-table-column label="下注时间" prop="bet_time" width="180" />
                    <el-table-column label="结算时间" prop="settlement_time" width="180" />
                    <el-table-column label="赔率类型" prop="odds_type" width="100" />
                    <el-table-column label="版本" prop="version" width="100" />
                    <!-- <el-table-column fixed="right" label="操作" width="180px" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['statistics:orderQuery:look']" size="small" @click="handleOpenVideo({
                                id: row.id,//	主键id
                                venue_code: row.venue_code,//	场馆名称
                                table_id: row.table_id,//	牌桌号
                            })">查看</el-button>
                        </template>
                    </el-table-column> -->
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
            <el-card class="fixed-card">
                <div class="stats-container">
                    <!-- <div class="stat-item">
                        <span class="label">喜金金额</span>
                        <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">税收金额</span>
                        <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">奖池金额</span>
                        <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                    </div> -->
                    <div class="stat-item">
                        <span class="label">投注金额</span>
                        <span class="value">{{ pager.otherData.total_bet_amount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">投注次数</span>
                        <span class="value">{{ pager.otherData.total_bet_time || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">输赢金额</span>
                        <span class="value">{{ pager.otherData.total_net_amount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">有效下注汇总</span>
                        <span class="value">{{ pager.otherData.total_valid_betamount || 0 }}</span>
                    </div>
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
import { formatDate ,shortcuts} from "@/utils/util";
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
// const dateRange = ref<[Date | null, Date | null]>([null, null]);
const dateRange = ref<[Date, Date]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);

const overRange = ref<[Date, Date]>([null,null]);
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const selectIndex = ref(0);
const tableTypeList = ref([
    { label: '注单查询', value: 0 },
    { label: '未结算注单查询', value: 1 },
])
const formData = reactive<requsetDataType[statisticsApi.fcBetRecordFindPage]>({
    id: "",//	主键id
    user_name: "",//	用户名
    user_id: "",//	用户id
    account: "",//	场馆用户名
    player_name: "",//	游戏用户名
    order_sn: "",//	游戏订单号
    game_code: "",//	游戏code码
    game_type: "",//	游戏类型
    game_name: "",//	游戏名称
    venue_code: "",//	场馆名称
    odds_type: "",//	赔率类型
    merchant_code: "",//	商户code
    startAt: formatDate(dateRange.value[0]),//	投注开始时间
    endAt: formatDate(dateRange.value[1]),//	投注结束时间
    last_startAt: "",//	结算开始时间
    last_endAt: "",//	结算结束时间
	
});

const { pager, getLists } = usePaging({
  fetchFun: (data: any) => {
    return selectIndex.value === 0 
      ? requestGameManageInfo(statisticsApi.fcBetRecordFindPage, data)
      : requestGameManageInfo(statisticsApi.fcBetRecordUnsettledFindPage, data);
  },
  params: formData,
  pageSize:20
});

const selectedChange = async () => {
  await nextTick();
  getLists(); // 直接调用现有方法刷新数据
}

const resetParams = () => {
    formData.id = "";
    formData.user_name = "";
    formData.user_id = "";
    formData.account = "";
    formData.player_name = "";
    formData.order_sn = "";
    formData.game_code = "";
    formData.startAt = "";
    formData.endAt = "";
	formData.last_startAt = "";
	formData.last_endAt = "";
    formData.game_name = "";
    formData.game_type = "";
    formData.odds_type = "";
    formData.venue_code = "";
    formData.merchant_code = "";
    dateRange.value = [null, null];
    overRange.value = [null, null];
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
    getLists();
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
    /* 新增：使卡片居右显示 */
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