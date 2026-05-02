<template>
  <div class="admin">
    <el-radio-group  v-model="tableSize" size="large">
      <el-radio-button v-for="(its,index) in tableSizeList" :label="its.label" :value="its.value"
                       :key="index" @click="tabChange(its)" />
    </el-radio-group>
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
        <el-form-item label="代理ID">
          <el-input class="w-[280px]" v-model="formData.id" placeholder="请输入" clearable/>
        </el-form-item>
        <el-form-item label="渠道包账号">
          <el-input class="w-[200px]" v-model="formData.id" placeholder="请输入" clearable/>
        </el-form-item>
        <el-form-item label="关联渠道包名">
          <el-input class="w-[200px]" v-model="formData.id" placeholder="请输入" clearable/>
        </el-form-item>
        <el-form-item label="创建时间">
          <daterange-picker class="w-[280px]" v-model:startTime="formData.startTime" v-model:endTime="formData.endTime"/>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
      <el-button type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        添加渠道包
      </el-button>
      <el-button  type="primary" @click="handleAllFollow">
        <template #icon><icon name="el-icon-Plus" /></template>
        批量关联
      </el-button>
      <el-button  type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        批量撤销
      </el-button>
      <el-button  type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        批量删除
      </el-button>
      <el-button type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        生成EXCEL
      </el-button>
      <div class="mt-4">
        <el-table :data="pager.lists" size="large"    @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column label="代理ID" prop="id" width="60" />
          <el-table-column label="渠道包账号" prop="id" width="100" />
          <el-table-column label="渠道密码" prop="id" width="100" />
          <el-table-column label="上级代理ID" prop="username" width="100" />
          <el-table-column label="渠道包ID" prop="username" width="100" />
          <el-table-column label="关联渠道包名" prop="username" width="100" />
          <el-table-column label="客户端类型" prop="nickname" width="100" />
          <el-table-column label="渠道扣量" prop="nickname" width="100" />
          <el-table-column label="创建时间" prop="createTime" width="180" />
          <el-table-column label="说明" prop="createTime" width="180" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button v-perms="['system:admin:edit']" type="primary" link @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button v-perms="['system:admin:edit']" type="primary" link @click="handleEdit(row)">
                统计信息
              </el-button>
              <el-button v-perms="['system:admin:edit']" type="primary" link @click="handleEdit(row)">
                渠道包详情
              </el-button>
              <el-button v-if="row.id != 1" v-perms="['system:admin:del']" type="danger" link @click="handleDelete(row.id)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
    <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false"/>
    <all-edit-popup v-if="showAllEdit" ref="allEditRef" @success="getLists" @close="showAllEdit = false"/>
  </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail,delets } from "@/api/user";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import EditPopup from "./edit.vue";
import AllEditPopup from "./allEdit.vue";
import { useRouter } from "vue-router";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();

const allEditRef = shallowRef<InstanceType<typeof AllEditPopup>>();
// 表单数据 查询条件  无为空
const  tableSize= ref<string>('API运营商列表')
const tableSizeList = ref<Array<{ label: string; value: string; path: string }>>([
  {label:'包网商列表',value:'包网商列表' ,path:'/permission/admin'},
  {label:'API运营商列表',value:'API运营商列表' ,path:'/permission/channelPackage'}
])
const formData = reactive<any>({
  id:'',
  startTime:'',
  endTime:'',
  kfType:''
});
const showEdit = ref(false);
const showAllEdit = ref(false);
const  tabChange = (it:any) =>{
  router.push({path:it.path});
}
const { pager, getLists } = usePaging({
  fetchFun: list,
  params: formData,
});

const resetPage = () => {
  getLists();
};

const resetParams = () => {
  Object.keys(formData).forEach((key) => {
    formData[key] = '';
  });
  getLists();
};

const handleAdd = async () => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("add");
};
const handleAllFollow = async () => {
  showAllEdit.value = true;
  await nextTick();
  allEditRef.value?.open("add");
};


//选择功能
const  handleSelectionChange =(data: any) => {

}

const handleEdit = async (data: any) => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("edit");
  editRef.value?.setFormData(data);
};

const handleDelete = async (id: number) => {
  await feedback.confirm("确定要删除？");
  await (delets as any)({ id });
  feedback.msgSuccess("删除成功");
  getLists();
};


onMounted(() => {
  getLists();
});
</script>
