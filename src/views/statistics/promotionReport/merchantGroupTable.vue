<template>
    <div class="merchantGrouptable">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
               <!-- <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item>
                   <el-button type="primary" @click="handleSeach">搜索</el-button>
               </el-form-item>
                <el-form-item>
                    <el-button  type="primary"  @click="resetParams">重置</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['statistics:promotionReport:merchantGroupTable:add']">添加</el-button>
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
        </el-space>
        <div class="mt-4">
            <el-table :data="lists" height="auto" @selection-change="">
                <el-table-column label="名称" prop="group_name" width="180" align="center" />
                <el-table-column label="组别代理" prop="invite_code" align="center" width="180"/>
                <el-table-column label="广告启动时间" prop="create_time" align="center"   width="180"/>
<!--                <el-table-column label="操作"  fixed="right" align="center">-->
<!--                    <template #default="{ row }">-->
<!--                        &lt;!&ndash; <el-button type="primary"  @click="handleEdit(row)">-->
<!--                            编辑-->
<!--                        </el-button> &ndash;&gt;-->
<!--                        <el-button type="danger"  @click="handleDelete(row.id)">-->
<!--                            删除-->
<!--                        </el-button>-->
<!--                    </template>-->
<!--                </el-table-column>-->
            </el-table>
<!--            <div class="flex mt-4 justify-end">-->
<!--                <pagination v-model="pager" @change="getLists" />-->
<!--            </div>-->
        </div>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="merchantGrouptable">
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import EditPopup from "./edit.vue";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import feedback from "@/utils/feedback";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[statisticsApi.fcAgentGroupList]>({
   merchant_code:"",
});

const lists =ref<any[]>([])
// const { pager, getLists } = usePaging({
//     fetchFun: (data) => requestGameManageInfo(statisticsApi.fcAgentGroupList, data),
//     params: formData,
// });

const getLists=async ()=>{
  const res= await requestGameManageInfo(statisticsApi.fcAgentGroupList, formData)
  const listMap= menusFn(res.data)
    lists.value= listMap.map((it: any) => {
    let newlist=[]
    it.list.forEach(its=>{
      newlist =[...newlist,its.invite_code]
    })
    it.invite_code =newlist.join(',')
    it.create_time=it.list[0].create_time
    return it
  })
}

const menusFn =(list:any) =>{
  if(!list.length){
    return []
  }
  let map = new Map();
  list.forEach(item => {
    if (!map.has(item.group_name)) {
      map.set(item.group_name,[]);
    }
    map.get(item.group_name).push(item);
  });
  const allLits= Array.from(map, ([group_name,list]) => ({ group_name,list }));
  return allLits
}

const handleSeach = async () => {
    getLists();
}


const resetParams = () => {
    formData.merchant_code = "";
    getLists();
}

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(statisticsApi.fcAgentGroupDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};


onMounted(() => {
    getLists();
});
</script>