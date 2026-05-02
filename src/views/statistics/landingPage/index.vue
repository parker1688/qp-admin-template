<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item prop='agent_id' label="推广ID" class="w-[280px]">
                    <el-input v-model="formData.agent_id" placeholder="推广ID" clearable />
                </el-form-item>
                <el-form-item prop='ip' label="访问IP" class="w-[280px]">
                    <el-input v-model="formData.ip" placeholder="访问IP" clearable />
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
                    <el-table-column label="商户名" prop="merchant_name" width="120" />
                    <el-table-column label="推广id" prop="agent_id" width="120" />
                    <el-table-column label="访问时间" prop="visit_time" width="180" />
                    <el-table-column label="访问IP " prop="ip" width="180" />
                    <el-table-column label="归属地" prop="address" :formatter="formatGameType" width="180" />
                    <el-table-column label="设备类型 " prop="device" :formatter="formatPhoneType"  width="180" />
                    <el-table-column label="是否下载" prop="download" :formatter="formatTurnType" width="180" />
                    <el-table-column label="是否联系客服" prop="customer" :formatter="formatTurnType" width="180" />
                    <el-table-column label="访问设备码" prop="" width="180" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
            <el-card class="fixed-card">
                <div class="stats-container">
                    <div class="stat-item">
                        <span class="label">总访问次数</span>
                        <span class="value">{{ resData.total_visit_count || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">IOS访问量</span>
                        <span class="value">{{ resData.visit_count1 || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">安卓访问量</span>
                        <span class="value">{{ resData.visit_count2 || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">总下载次数</span>
                        <span class="value">{{ resData.total_download_count || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">Android下载次数</span>
                        <span class="value">{{ resData.download_count2 || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">IOS下载次数</span>
                        <span class="value">{{ resData.download_count1 || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">客服请求量</span>
                        <span class="value">{{ resData.customer_count || 0 }}</span>
                    </div>
                </div>
            </el-card>
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { USER_KEY } from "@/enums/cacheEnums";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const resData = ref<responseDataType[statisticsApi.fcClientLogStatics]>({} as responseDataType[statisticsApi.fcClientLogStatics]);
const formData = reactive<requsetDataType[statisticsApi.fcClientLogFindByKey]>({
    startAt: "",//	开始时间
    endAt: "",//	结束时间
    agent_id: undefined,//	推广id
    ip: "",//	ip
    address: "",//	省编码
    device: "",//	平台类型：0: h5, 1: ios, 2: 安卓
    download: "",//	是否下载：0否1是
    customer: "",//	是否联系客服：0否1是
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcClientLogFindByKey, data),
    params: formData,
});

const resetParams = () => {
    formData.startAt = "";
    formData.endAt = "";
    formData.agent_id = undefined;
    formData.ip = "";
    dateRange.value = [null, null];
    getLists();
}
const handleSeach = async () => {
    getLists();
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


const formatGameType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        1: '香港',
        2: '澳门',
        3: '台灣',
        4: '北京',
        5: '天津',
        6: '上海',
        7: '重庆',
        8: '新疆',
        9: '内蒙古',
        10: '西藏',
        11: '广西',
        12: '宁夏',
        13: '河北',
        14: '河南',
        15: '山西',
        16: '山东',
        17: '陕西',
        18: '黑龙江',
        19: '吉林',
        20: '辽宁',
        21: '江苏',
        22: '浙江',
        23: '安徽',
        24: '福建',
        25: '江西',
        26: '海南',
        27: '湖北',
        28: '湖南',
        29: '广东',
        30: '四川',
        31: '贵州',
        32: '云南',
        33: '甘肃',
        34: '青海'

    };
    return gameTypeMap[cellValue] || '未知';
}


const formatPhoneType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        0: 'h5',
        1: 'ios',
        2: '安卓'
    };
    return gameTypeMap[cellValue] || '未知';
}

const formatTurnType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        0: '否',
        1: '是'
    };
    return gameTypeMap[cellValue] || '未知';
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

const getOtherData = async () => {
    await requestGameManageInfo(statisticsApi.fcClientLogStatics, {}).then((res) => {
        resData.value = res.data as any;
    });
};


onMounted(() => {
    getOtherData();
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