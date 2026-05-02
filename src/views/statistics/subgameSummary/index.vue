<template>
    <div class="main">
        <el-card>
            <tableList :list="tableTypeList" v-model="selectIndex" @tabChange="" class="mb-10" />
        </el-card>
        <game v-if="selectIndex === 0" />
        <platform v-if="selectIndex === 1" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { useRouter } from "vue-router";
import game from "./game.vue";
import platform from "./platform.vue";
const router = useRouter();
const selectIndex = ref(0);




const tableTypeList = ref<{
    label: string;
    value: number;
}[]>([
    { label: "子游戏汇总", value: 0 },
    { label: "平台汇总", value: 1 },
]);


onMounted(async () => {

});
</script>