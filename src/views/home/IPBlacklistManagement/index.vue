<template>
    <div class="main">
        <el-card>
            <tableList :list="tableTypeList" v-model="selectIndex" class="mb-10" />
            <deviceBlackList v-if="selectIndex === 0" />
            <IPBlackList v-if="selectIndex === 1" />
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import deviceBlackList from "./deviceBlackList.vue";
import IPBlackList from "./IPBlackList.vue";
const selectIndex = ref(0);
const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "设备黑名单", value: 0 },
    { label: "IP黑名单", value: 1 },
]);

onMounted(async () => {

});
</script>