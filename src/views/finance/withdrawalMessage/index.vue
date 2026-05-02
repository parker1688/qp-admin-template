<template>
    <div class="main">
        <el-card>
            <tableList :list="tableTypeList" v-model="selectIndex" @tabChange="selectedChange" class="mb-10" />
            <el-input class="w-[280px]" placeholder="用户ID" v-model="userId" clearable />
            <el-button type="primary" class="ml-20" size="default" @click="handleSearch">搜索</el-button>
        </el-card>
        <bank v-if="selectIndex === 0" ref="currentComponent" />
        <alipay v-if="selectIndex === 1" ref="currentComponent" />
        <ustd v-if="selectIndex === 2" ref="currentComponent" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { useRouter } from "vue-router";
import alipay from "./alipay.vue";
import bank from "./bank.vue";
import ustd from "./ustd.vue";
const router = useRouter();
const showEdit = ref(false);
const isInitialized = ref(false);
const selectIndex = ref(0);
const userId = ref('')

interface ComponentWithSearch {
    search: (userId: string) => void
}
const currentComponent = ref<ComponentWithSearch | null>(null); // 统一引用当前组件
const handleSearch = () => {
    if (!currentComponent.value?.search) {
        return console.error('当前组件未实现search方法')
    }
    currentComponent.value.search(userId.value)
}


const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "银行卡", value: 0 },
    { label: "支付宝", value: 1 },
    { label: "虚拟钱包", value: 2 },
]);

const selectedChange = async (it: any) => {
    userId.value = "";
}

onMounted(async () => {

});
</script>