<template>
    <el-card class="!border-none" shadow="never">
        <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
            <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                <el-select v-model="formData.merchant_code" placeholder="商户选择" @change="handleMerchantChange">
                    <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                        :value="item.merchant_code" />
                </el-select>
            </el-form-item>
            <!-- <el-form-item prop="status" class="w-[280px]" label="时间类型">
                <el-select v-model="selectType" placeholder="时间" @change="handleSelectChange">
                    <el-option label="今天" :value="1" />
                    <el-option label="本周" :value="2" />
                    <el-option label="本月" :value="3" />
                </el-select>
            </el-form-item> -->
            <el-form-item>
                <el-button type="primary" :loading="loading" @click="handleSelectChange(1)">今天</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" :loading="loading" @click="handleSelectChange(2)">本周</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" :loading="loading" @click="handleSelectChange(3)">本月</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <div class="card-container">
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="chartData" theme="light" height="280px"
                    width="280px" />
            </div>
            <div class="card-item-title">新增用户:{{ chartData[1].value - chartData[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="chartData[1].value - chartData[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="chartData[1].value - chartData[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': chartData[1].value >= chartData[0].value, 'text-red': chartData[1].value < chartData[0].value }">
                        {{ ((chartData[0].value == 0 ? (chartData[1].value == 0 ? 0 : 1) : (chartData[1].value -
                            chartData[0].value) /
                            chartData[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="loginData" theme="light" height="280px"
                    width="280px" />
            </div>
            <div class="card-item-title">活跃用户:{{ loginData[1].value - loginData[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="loginData[1].value - loginData[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="loginData[1].value - loginData[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': loginData[1].value >= loginData[0].value, 'text-red': loginData[1].value < loginData[0].value }">
                        {{ ((loginData[0].value == 0 ? (loginData[1].value == 0 ? 0 : 1) : (loginData[1].value -
                            loginData[0].value) /
                            loginData[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="chargeData" theme="light" height="280px"
                    width="280px" />
            </div>
            <div class="card-item-title">充值金额: {{ chargeData[1].value - chargeData[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="chargeData[1].value - chargeData[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="chargeData[1].value - chargeData[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': chargeData[1].value >= chargeData[0].value, 'text-red': chargeData[1].value < chargeData[0].value }">
                        {{ ((chargeData[0].value == 0 ? (chargeData[1].value == 0 ? 0 : 1) : (chargeData[1].value -
                            chargeData[0].value) /
                            chargeData[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="getData" theme="light" height="280px" width="280px" />
            </div>
            <div class="card-item-title">提现金额:{{ getData[1].value - getData[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="getData[1].value - getData[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="getData[1].value - getData[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': getData[1].value >= getData[0].value, 'text-red': getData[1].value < getData[0].value }">
                        {{ ((getData[0].value == 0 ? (getData[1].value == 0 ? 0 : 1) : (getData[1].value -
                            getData[0].value) /
                            getData[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="firstCharge" theme="light" height="280px"
                    width="280px" />
            </div>
            <div class="card-item-title">首充金额:{{ firstCharge[1].value - firstCharge[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="firstCharge[1].value - firstCharge[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="firstCharge[1].value - firstCharge[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': firstCharge[1].value >= firstCharge[0].value, 'text-red': firstCharge[1].value < firstCharge[0].value }">
                        {{ ((firstCharge[0].value == 0 ? (firstCharge[1].value == 0 ? 0 : 1) : (firstCharge[1].value -
                            firstCharge[0].value) /
                            firstCharge[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
        <el-card class="card-item">
            <div class="chart-container">
                <LineChart :options="customOptions" :chart-data="incomeData" theme="light" height="280px"
                    width="280px" />
            </div>
            <div class="card-item-title">游戏收益:{{ incomeData[1].value - incomeData[0].value }}
                <div class="card-item-detil">
                    <el-icon v-if="incomeData[1].value - incomeData[0].value >= 0">
                        <Top />
                    </el-icon>
                    <el-icon v-if="incomeData[1].value - incomeData[0].value < 0">
                        <Bottom />
                    </el-icon>
                    <div class="card-item-percent"
                        :class="{ 'text-green': incomeData[1].value >= incomeData[0].value, 'text-red': incomeData[1].value < incomeData[0].value }">
                        {{ ((incomeData[0].value == 0 ? (incomeData[1].value == 0 ? 0 : 1) : (incomeData[1].value -
                            incomeData[0].value) /
                            incomeData[0].value) * 100).toFixed(2) }}%
                    </div>
                    环比{{ nameType }}
                </div>
            </div>
        </el-card>
    </div>
    <div class="card-container">
        <el-card class="card-item">
            <LineChart :options="regestOptions" :chart-data="regestData" theme="light" height="700px" width="900px"
                class="line" />
            <div class="card-item-title">实时注册</div>
        </el-card>
        <el-card class="card-item">
            <FunnelChart class="line" :options="kindOption" title="用户分层" :chart-data="kindChart" theme="light"
                height="700px" width="800px" />
            <div class="user-tier-desc">
                总人数：{{ fcDashboardUserData.total_num }}<br>
                R1=新增人数：{{ fcDashboardUserData.num1 }}<br>
                R2=活跃人数：{{ fcDashboardUserData.num2 }}<br>
                R3=沉默人数：{{ fcDashboardUserData.num3 }}<br>
                R4=流失人数：{{ fcDashboardUserData.num4 }}<br>
                沉默：超出7日未登录的玩家<br>
                活跃：7日内有登录记录的玩家<br>
                新增：新增的用户注册数量<br>
                流失：超出30日未登录的用户
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { homeApi, requestGameManageInfo } from "@/api/home";
import LineChart from '@/components/line-chart/index.vue';
import FunnelChart from '@/components/funnel-chart/index.vue';
import useUserStore from "@/stores/modules/user";
import { formatDate } from '@/utils/util';
import { ElMessage } from 'element-plus';
import type { EChartsOption } from 'echarts';
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const selectType = ref(1);

const nameType = ref('昨天');
const loading = ref(false);

const formData = reactive<requsetDataType[homeApi.fcDashboardPics]>({
    merchant_code: "",//	merchant_code
    merchant_name: "",//	merchant_name
    start_time: "",//	本上周期统计开始时间,格式 “2006-01-02 15:04:05”
    end_time: "",//	本上周期统计结束时间,格式 “2006-01-02 15:04:05”
    pre_start_time: "",//	本上周期统计开始时间,格式 “2006-01-02 15:04:05”
    pre_end_time: "",//	本上周期统计结束时间,格式 “2006-01-02 15:04:05”
});


const handleMerchantChange = (value: any) => {
    const merchant = fcMerchantVenueLists.value.find((item: any) => item.merchant_code == value);
    formData.merchant_name = merchant?.merchant_name || '';
    handleSeach();
}

const handleSelectChange = async (value: any) => {
    selectType.value = value;
    switch (value) {
        case 1:
            //今日凌晨
            formData.start_time = formatDate(new Date(new Date().setHours(0, 0, 0, 0)));
            // 当前时间
            const now = new Date();
            formData.end_time = formatDate(now);
            // 昨天零点
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            yesterday.setHours(0, 0, 0, 0);
            formData.pre_start_time = formatDate(yesterday);
            yesterday.setHours(23, 59, 59, 999)
            formData.pre_end_time = formatDate(yesterday);
            break;
        case 2:
            // 本周时间处理
            const nowDate = new Date();
            // 本周日
            const sunday = new Date(nowDate);
            sunday.setDate(nowDate.getDate() - nowDate.getDay());
            sunday.setHours(0, 0, 0, 0);
            formData.start_time = formatDate(sunday);
            // 当前时间
            formData.end_time = formatDate(nowDate);
            // 上周日
            const lastSunday = new Date(sunday);
            lastSunday.setDate(sunday.getDate() - 7);
            formData.pre_start_time = formatDate(lastSunday);
            // 上周六
            const lastSaturday = new Date(lastSunday);
            lastSaturday.setDate(lastSunday.getDate() + 6);
            lastSaturday.setHours(23, 59, 59, 999);
            formData.pre_end_time = formatDate(lastSaturday);
            break;
        case 3:
            // 本月时间处理
            const currentDate = new Date();
            // 本月第一天
            const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
            formData.start_time = formatDate(firstDay);
            // 当前时间
            formData.end_time = formatDate(currentDate);
            // 上个月第一天
            const prevMonthFirstDay = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
            formData.pre_start_time = formatDate(prevMonthFirstDay);
            // 上个月最后一天
            const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            prevMonthLastDay.setHours(23, 59, 59, 999);
            formData.pre_end_time = formatDate(prevMonthLastDay);
            break;
    }
    await handleSeach();
};

const chartData = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);

const loginData = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);
const chargeData = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);
const getData = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);
const firstCharge = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);
const incomeData = ref([
    { name: '昨天', value: 0 },
    { name: '今天', value: 0 },
]);



const regestData = ref<{ name: string, value: number }[]>([

]);

const customOptions: EChartsOption = {
    xAxis: {
        type: 'category',
        data: ['昨天', '今天'],
        boundaryGap: true,  // 增加边界间隔
        axisLabel: {
            interval: 0  // 确保所有标签显示
        }
    },
    yAxis: {
        type: 'value',
        boundaryGap: [0, 0.1]  // 设置Y轴边界
    },
    series: [
        {
            type: 'bar',
            barWidth: '40%',  // 减小柱状图宽度
            data: [1, 1],
            itemStyle: {
                borderRadius: [4, 4, 0, 0]  // 添加圆角
            }
        }
    ],
    grid: {
        left: '3%',  // 调整图表边距
        right: '4%',
        bottom: '3%',
        containLabel: true  // 确保标签在边界内
    }
};

const regestOptions: EChartsOption = {
    xAxis: {
        type: 'category',
        data: ['昨天', '今天'],
        boundaryGap: true,  // 增加边界间隔
        axisLabel: {
            interval: 0  // 确保所有标签显示
        }
    },
    yAxis: {
        type: 'value',
        boundaryGap: [0, 0.1]  // 设置Y轴边界
    },
    series: [
        {
            type: 'bar',
            barWidth: '40%',  // 减小柱状图宽度
            data: [1, 1],
            itemStyle: {
                borderRadius: [4, 4, 0, 0]  // 添加圆角
            }
        }
    ],
    grid: {
        left: '3%',  // 调整图表边距
        right: '4%',
        bottom: '3%',
        containLabel: true  // 确保标签在边界内
    }
};



const handleSeach = async () => {
    if (!formData.merchant_code) {
        ElMessage.error('请选择商户！');
        return;
    }

    loading.value = true;
    try {
        const picsRes = await requestGameManageInfo(homeApi.fcDashboardPics, formData);
        let data = picsRes.data as any as responseDataType[homeApi.fcDashboardPics];
        let _name = nameType.value = selectType.value == 1 ? '昨天' : selectType.value == 2 ? "上周" : "上月";
        let _nowName = selectType.value == 1 ? '今天' : selectType.value == 2 ? "本周" : "本月";
        chartData.value = [
            { name: _name, value: data.pre_add_user_num },
            { name: _nowName, value: data.add_user_num }
        ].map(item => ({ ...item }));
        loginData.value = [
            { name: _name, value: data.pre_login_user_count },
            { name: _nowName, value: data.login_user_count }
        ].map(item => ({ ...item }));
        chargeData.value = [
            { name: _name, value: data.pre_recharge_amount },
            { name: _nowName, value: data.recharge_amount }
        ].map(item => ({ ...item }));
        getData.value = [
            { name: _name, value: data.pre_withdraw_amount },
            { name: _nowName, value: data.withdraw_amount }
        ].map(item => ({ ...item }));
        firstCharge.value = [
            { name: _name, value: data.pre_first_recharge_amount },
            { name: _nowName, value: data.first_recharge_amount }
        ].map(item => ({ ...item }));
        incomeData.value = [
            { name: _name, value: data.pre_net_amount },
            { name: _nowName, value: data.net_amount }
        ].map(item => ({ ...item }));

        await Promise.all([getfcDashboardHourData(), kindUpdateChart()]);
    } catch (error) {
        ElMessage.error('查询产品统计失败，请稍后重试');
    } finally {
        loading.value = false;
    }
}


const getfcDashboardHourData = async () => {
    const res = await requestGameManageInfo(homeApi.fcDashboardHour, formData);
    let data = res.data as any as responseDataType[homeApi.fcDashboardHour];
    const now = new Date();
    const currentHour = now.getHours();
    // 生成24小时标签，从当前小时往前推算
    const hourLabels = Array.from({ length: 24 }, (_, i) => {
        const hour = (currentHour - i + 24) % 24;
        return `${hour}点`;
    }).reverse();

    regestData.value = hourLabels.map(name => ({ name, value: 0 }));

    for (let i = 0; i < data.register_num.length; i++) {
        regestData.value[data.register_num.length - 1 - i].value = data.register_num[i];
    }
}


const kindOption = {
    title: {
        text: '用户分层'
    },
    tooltip: {
        trigger: 'item', // 修改为ECharts支持的特定值
        formatter: '{a} <br/>{b} : {c}%'
    },
    toolbox: {
        feature: {
            dataView: { readOnly: false },
            restore: {},
            saveAsImage: {}
        }
    },
    legend: {
        data: ['流失', '沉默', '活跃', '新增']
    },
    series: [
        {
            name: '用户分层',
            type: 'funnel',
            left: '10%',
            top: 60,
            bottom: 80,
            width: '80%',
            min: 0,
            max: 100,
            minSize: '0%',
            maxSize: '100%',
            sort: 'descending',
            gap: 2,
            label: {
                show: true,
                position: 'left',
                formatter: '{b} :{c}%',
            },
            labelLine: {
                length: 10,
                lineStyle: {
                    width: 1,
                    type: 'solid'
                }
            },
            itemStyle: {
                borderColor: '#fff',
                borderWidth: 1
            },
            emphasis: {
                label: {
                    fontSize: 20
                }
            },
            data: [
                { value: 0, name: '流失' },
                { value: 0, name: '沉默' },
                { value: 0, name: '活跃' },
                { value: 0, name: '新增' },
            ]
        }
    ]
} as EChartsOption;

const kindChart = ref([
    { value: 0, name: '流失' },
    { value: 0, name: '沉默' },
    { value: 0, name: '活跃' },
    { value: 0, name: '新增' },
]);


const fcDashboardUserData = ref<responseDataType[homeApi.fcDashboardUser]>({} as responseDataType[homeApi.fcDashboardUser]);

const kindUpdateChart = async () => {
    const res = await requestGameManageInfo(homeApi.fcDashboardUser, formData);
    let data = fcDashboardUserData.value = res.data as any as responseDataType[homeApi.fcDashboardUser];
    //@ts-ignore
    kindOption.series[0].minSize = "10%";
    kindChart.value = [
        {
            value: data.total_num === 0 ? 0 : Math.floor((data.num4 / data.total_num) * 100),
            name: '流失'
        },
        {
            value: data.total_num === 0 ? 0 : Math.floor((data.num3 / data.total_num) * 100),
            name: '沉默'
        },
        {
            value: data.total_num === 0 ? 0 : Math.floor((data.num2 / data.total_num) * 100),
            name: '活跃'
        },
        {
            value: data.total_num === 0 ? 0 : Math.floor((data.num1 / data.total_num) * 100),
            name: '新增'
        }
    ]
};


onMounted(() => {
    const merchants = fcMerchantVenueLists.value || [];
    if (merchants.length > 0) {
        formData.merchant_code = merchants[0].merchant_code;
        formData.merchant_name = merchants[0].merchant_name || '';
        handleSelectChange(1);
    }
});

</script>
<style scoped>
.line {
    border: 1px dashed var(--el-border-color);
    left: 120px;
}

.card-container {
    display: flex;
    gap: 20px;
    justify-content: space-between;
    padding: 10px;
    /* 容器边距 */
}

.card-item {
    flex: 1 1 calc(33.33% - 20px);
    width: 200px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    position: relative;
    /* 为绝对定位提供参考 */
    min-height: 300px;
}

.card-item-title {
    display: flex;
    align-items: center;
    gap: 8px;
    position: static;
    margin-bottom: 8px;
    white-space: nowrap;
}

.card-item-detil {
    position: static;
    display: flex;
    align-items: center;
    gap: 4px;
}

.chart-container {
    position: absolute;
    top: 2px;
    right: 10px;
    z-index: 10;
}

.text-green {
    color: green;
}

.text-red {
    color: red;
}

.user-tier-desc {
    position: absolute;
    right: 210px;
    /* 右侧间距 */
    bottom: 50px;
    /* 底部间距 */
    font-size: 12px;
    line-height: 1.5;
    text-align: right;
    /* 文字右对齐 */
    padding: 10px;
    background-color: rgba(255, 255, 255, 0.8);
    /* 半透明白色背景 */
    border-radius: 4px;
}
</style>
