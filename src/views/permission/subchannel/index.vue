<template>
  <div class="admin">
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
        <el-form-item label="渠道包">
          <el-select class="w-[280px]" v-model="formData.username">
            <el-option label="渠道1" value="渠道1" />
            <el-option label="渠道12" value="渠道12" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <daterange-picker class="w-[280px]" v-model:startTime="formData.startTime" v-model:endTime="formData.endTime"/>
        </el-form-item>
        <el-form-item label="说明">
          <el-select class="w-[280px]" v-model="formData.username">
            <el-option label="说明1" value="说明1" />
            <el-option label="说明12" value="说明12" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
      <el-button  type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        批量删除
      </el-button>
      <el-button type="primary" @click="handleAdd">
        <template #icon><icon name="el-icon-Plus" /></template>
        新增
      </el-button>
      <div class="mt-4">
        <el-table :data="pager.lists" size="large"    @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column label="子账号" prop="id" width="60" />
          <el-table-column label="渠道包ID" prop="id" width="60" />
          <el-table-column label="密码" prop="id" width="100" />
          <el-table-column label="关联渠道包" prop="username" width="100" />
          <el-table-column label="创建时间" prop="createTime" width="180" />
          <el-table-column label="说明" prop="createTime" width="200" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button v-perms="['system:admin:edit']" type="primary" link @click="handleEdit(row)">
                编辑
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
  </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail,delets } from "@/api/user";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import EditPopup from "./edit.vue";
import { useRouter } from "vue-router";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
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
