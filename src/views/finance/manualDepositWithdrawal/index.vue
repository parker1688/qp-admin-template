<template>
    <div class="main">
        <el-card>
            <tableList :list="tableTypeList" v-model="selectIndex" class="mb-10" />
            <manualDeposit v-if="selectIndex === 0"   class="flex mt-2 justify-center" />
            <manualDepositLogs v-if="selectIndex === 1" />
            <manualWithdrawal v-if="selectIndex === 2"  class="flex mt-2 justify-center"  />
            <manualWithdrawalLogs v-if="selectIndex === 3" />
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import manualDeposit from "./manualDeposit.vue";
import manualDepositLogs from "./manualDepositLogs.vue";
import manualWithdrawal from "./manualWithdrawal.vue";
import manualWithdrawalLogs from "./manualWithdrawalLogs.vue";
const selectIndex = ref(0);
const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "人工存款", value: 0 },
    { label: "人工存款记录", value: 1 },
    { label: "人工扣款", value: 2 },
    { label: "人工扣款记录", value: 3 },
]);

onMounted(async () => {

});
</script>