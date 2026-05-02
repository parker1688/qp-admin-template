<template>
    <div class="admin">
        <el-card class="!border-none flex mt-2 justify-center" shadow="never">
            <el-form ref='formRef' :model="formData" :label-position="labelPosition" label-width="auto"
                :rules='formRules'>
                <el-form-item label="场馆名称" class="w-[280px]" prop="venue_code">
                    <el-select v-model="formData.venue_code" placeholder="场馆选择">
                        <el-option v-for="item in fcVenueLists" :key="item.id" :label="item.venue_name"
                            :value="item.venue_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[280px]" label="时间" prop="create_time">
                    <el-date-picker type="datetime" start-placeholder="开始时间" end-placeholder="结束时间" v-model="dateRange"
                        @change="handleDateChange" :disabledDate="(date: Date) => date > new Date()">
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button class="ml-[140px]" type="primary" @click="getLists">补单</el-button>
                </el-form-item>
                <el-form-item>
                    场馆时区：CQ9，AG，JDB UTC-4 VR UTC+0
                    JDB一小时内不能手动拉单；<br>
                    拉单时间为10分钟内的订单；(保证用户订单丢失时间在拉单时间的10分钟内)
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import feedback from "@/utils/feedback";
import { formatDate } from "@/utils/util";
import type { FormInstance, FormProps } from 'element-plus';
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const formRef = shallowRef<FormInstance>();
const labelPosition = ref<FormProps['labelPosition']>('right');
const dateRange = ref<Date | null>(null);

const formData = reactive<requsetDataType[statisticsApi.fcManualBetRecordManualPullRecord]>({
    venue_code: "", // 场馆简写：tyqp,mgqp
    create_time: "", // 开始时间，格式：“2025-05-21 20:20:00” 省略终止时间，默认是开始时间10分钟后
});

const formRules = reactive({
    venue_code: [
        { required: true, message: '场馆名称不能为空', trigger: 'change' }
    ],
    create_time: [
        { required: true, message: '请选择时间范围', trigger: 'change' }
    ]
});

const getLists = async () => {
    await formRef.value?.validate();
    await requestGameManageInfo(statisticsApi.fcManualBetRecordManualPullRecord, formData).then((res) => {
        if (res.code == 200 || res.code == 0) {
            formData.venue_code = "";
            formData.create_time = "";
            dateRange.value = null;
            feedback.msgSuccess("操作成功");
        } else {
            feedback.msgSuccess(res.msg);
        }
    });
};

const handleDateChange = (val: Event | Date | null | undefined) => {
    if (!(val instanceof Date)) {
        formData.create_time = '';
        return;
    }
    // 将 dateRange 的值赋值给 formData.create_time，并将秒数设置为00
    const formattedDate = formatDate(val);
    formData.create_time = formattedDate.substring(0, formattedDate.lastIndexOf(':')) + ':00';
};

const getFcVenueLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
};

onMounted(() => {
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