<template>
    <div class="admin">
        <el-descriptions :column="3" direction="vertical" border class="mt-4">
            <el-descriptions-item label="用户名" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
            <el-descriptions-item label="联系方式" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
            <el-descriptions-item label="所属部门" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
            <el-descriptions-item label="权限组" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
            <el-descriptions-item label="登录ip" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
            <el-descriptions-item label="所属商户" label-align="center" align="center">{{ userInfo }}
            </el-descriptions-item>
        </el-descriptions>
    </div>
</template>

<script lang="ts" setup name="user">
import type { ComponentSize } from 'element-plus';
const userId = ref('')


const userInfo = ref({})
const getUserInfoBut = () => {
    let data = {
        user_id: userId.value
    }
}

const size = ref<ComponentSize>('default')
const open = (item: any) => {
    userId.value = item
    getUserInfoBut();
}


defineExpose({
    open
})
</script>