<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]"  label="商馆选择">
                    <el-select  v-model="formData.venue_code" placeholder="商馆选择"
                        @change="handleVenueChange">
                        <el-option v-for="item in fcVenueLists" :key="item.id" :label="item.venue_name"
                            :value="item.venue_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="场馆类型" prop="venue_type" class="w-[280px]">
                    <el-select v-model='formData.venue_type'>
                        <el-option label="棋牌" value="chess" />
                        <el-option label="电游" value="elecgame" />
                        <el-option label="真人" value="live" />
                        <el-option label="体育" value="sport" />
                        <el-option label="电竞" value="esport" />
                        <el-option label="彩票" value="lottery" />
                        <el-option label="捕鱼" value="fish" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[280px]" label="游戏名">
                    <el-input  v-model="formData.game_name" placeholder="游戏名" clearable />
                </el-form-item>
                <el-form-item  class="w-[300px]" label="游戏英文名">
                    <el-input  v-model="formData.game_name_pinyin" placeholder="游戏英文名" clearable />
                </el-form-item>
                <el-form-item class="w-[280px]" label="游戏编码">
                    <el-input v-model="formData.game_code" placeholder="游戏编码" clearable />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        <template #icon>
                            <el-icon>
                                <Search />
                            </el-icon>
                        </template>
                        搜索
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" v-perms="['gameManage:gameList:add']" @click="() => handleAdd()">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        新增
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" >
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="场馆名" prop="venue_name" width="100">
                        <template #default="{ row }">
                            {{fcVenueLists.find(item => item.venue_code == row.venue_code)?.venue_name}}
                        </template>
                    </el-table-column>
                    <el-table-column label="场馆编码" prop="venue_code" width="100" />
                    <el-table-column label="场馆类型" prop="venue_type" width="100" :formatter="formatVenueType" />
                    <el-table-column label="游戏名" prop="game_name" width="200" />
                    <el-table-column label="游戏封面图" prop="game_name" width="150">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img_icon" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="游戏编码" prop="game_code" width="" />
                    <el-table-column label="游戏英文名" prop="game_name_pinyin" width="" />
                    <el-table-column label="热门" prop="hot" width="120">
                        <template #default="{ row }">
                            <el-switch v-model="row.hot" class="ml-2" inline-prompt  v-perms="['gameManage:gameList:check']"
                                       style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="是"
                                inactive-text="否" @change="handleSwitchOutChange(row)" :active-value="1"
                                :inactive-value="2" />
                        </template>
                    </el-table-column>
                    <el-table-column label="排序号" prop="sort" sortable :sort-method="sortStatus" width="100" />
                    <el-table-column label="分类名称" prop="game_type" width="100" :formatter="formatGameType" />
                    <el-table-column label="游戏开关" prop="status" width="120">
                        <template #default="{ row }">
                            <el-switch v-model="row.status" class="ml-2" inline-prompt  v-perms="['gameManage:gameList:check']"
                                       style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="上线"
                                inactive-text="下线" @change="handleSwitchOutChange(row)" :active-value="1"
                                :inactive-value="2" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="260" fixed="right"  align="center">
                        <template #default="scope">
                            <el-button size="small" v-perms="['gameManage:gameList:edit']" type="primary" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" type="danger" v-perms="['gameManage:gameList:del']" @click="handleDelete(scope.$index, scope.row)">
                                删除
                            </el-button>
                            <el-button size="small" type="danger" v-perms="['gameManage:gameList:check']" @click="handleTipsOpen(scope)">
                                商户黑名单管理
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
        <tips-popup v-if="showTips" ref="tipRef" @success="getLists" @close="showTips = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import EditPopup from "./edit.vue";
import TipsPopup from "./tips.vue";
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const tipRef = shallowRef<InstanceType<typeof TipsPopup>>();
const showEdit = ref(false);
const isInitialized = ref(false);
const showTips = ref(false);
const fcVenueLists = ref<responseDataType[gameManageApi.fcVenueFindPage][]>([]); // 新增变量

const formData = reactive<requsetDataType[gameManageApi.fcVenueGameFindPage]>({
    venue_name: "",//	场馆名称
    venue_code: "",//	场馆code
    venue_type: "",//	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
    game_name: "",//	游戏名称
    game_name_pinyin: "",//	游戏英文名称
    game_type: "",//	游戏分类标识 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
    game_code: "",//	游戏codea
});


const handleEdit = async (_index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(gameManageApi.fcVenueGameFindPage, data),
    params: formData,
});

const handleVenueChange = (selectedValue: string) => {
    const selectedVenue = fcVenueLists.value.find(item => item.venue_code === selectedValue);
    if (selectedVenue) {
        formData.venue_code = selectedVenue.venue_code;
    }
};

const getFcVenueLists = async () => { // 新增函数
    await requestGameManageInfo(gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
}

const handleSeach = async () => {
    getLists();
}


const handleAdd = async (_index?: number, _row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleTipsOpen = async (data: any) => {
    showTips.value = true;
    await nextTick();
    tipRef.value?.open("add");
    tipRef.value?.setFormData(data);
}

const handleDelete = async (_index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(gameManageApi.fcVenueGameDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    formData.venue_code = "";
    formData.venue_name = "";
    formData.game_name = "";
    formData.game_name_pinyin = "";
    formData.game_code = "";
    formData.venue_type = "";
    getLists();
}

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleSwitchOutChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            gameManageApi.fcVenueGameUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        feedback.msgError("状态更新失败")
    }
}

const formatVenueType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        "chess": '棋牌',
        "elecgame": '电游',
        "live": '真人',
        "sport": '体育',
        "esport": '电竞',
        "lottery": '彩票',
        "fish": '捕鱼',
    };

    let strArr = [];
    for (const key of cellValue.split(",")) {
        strArr.push(gameTypeMap[key]);
    }
    return strArr.join(",") || '未知类型';
}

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

onMounted(() => {
    getLists().then(() => {
        isInitialized.value = true;
    });
    getFcVenueLists();
});
</script>