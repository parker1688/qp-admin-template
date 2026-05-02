<template>
    <div class="main">
        <el-card>
            <tableList :list="tableTypeList" v-model="selectIndex" @tabChange="selectedChange" class="mb-10" />
            <sendMessage v-if="selectIndex === 0" />
            <messageTemplate v-if="selectIndex === 1" />
            <systemMessage v-if="selectIndex === 2" />
            <messageSeach v-if="selectIndex === 3" />
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import { useRouter } from "vue-router";
import messageSeach from "./messageSeach.vue";
import messageTemplate from "./messageTemplate.vue";
import sendMessage from "./sendMessage.vue";
import systemMessage from "./systemMessage.vue";

const router = useRouter();
const showEdit = ref(false);
const isInitialized = ref(false);
const selectIndex = ref(0);
const merchant_name = ref("");

const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "人工邮件发送", value: 0 },
    { label: "邮件模板", value: 1 },
    { label: "系统邮件发送", value: 2 },
    { label: "邮件列表", value: 3 },
]);

const selectedChange = async (it: any) => {
}

const tableRef = ref()
const selectExportArr = ref<any>([])

const handleRestParams = async () => {
    selectedChange({ value: tableTypeList.value[selectIndex.value].value });
}

onMounted(async () => {

});
</script>