<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="场馆名" prop="venue_name">
                    <el-select class="w-[280px]" placeholder="商馆选择" @change="handleVenueChange">
                        <el-option v-for="item in fcVenueLists" :key="item.id" :label="item.venue_name"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="任务类型" prop="venue_id">
                    <el-select class="w-[280px]">
                        <el-option label="通用任务" value="common" />
                        <el-option label="类型一" value="type1" />
                    </el-select>
                </el-form-item>
                <el-form-item label="任务名称" prop="venue_code">
                    <el-input class="w-[280px]" />
                </el-form-item>
                <el-form-item label="弹窗显示" prop="merchant_code">
                    <el-checkbox-group :max="1">
                        <el-checkbox v-model="checked2">显示</el-checkbox>
                        <el-checkbox v-model="checked2">隐藏</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="任务排序" prop="venue_code">
                    <el-input class="w-[280px]" />
                </el-form-item>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="任务图片" prop="img_icon">
                            <upload @change="handleUploadChange" type="image" :limit="1" :showProgress="false"
                                :multiple="false" class="custom-upload" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="H5 banner图片" prop="img_bar">
                            <upload @change="handleUploadOtherChange" type="image" :limit="1" :showProgress="false"
                                :multiple="false" class="custom-upload" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="任务图片链接" prop="venue_code">
                            <el-input class="w-[280px]" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="H5 banner图片链接" prop="venue_code">
                            <el-input class="w-[280px]" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="任务详情" prop="venue_code">
                            <el-input class="w-[280px]" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="H5 banner详情" prop="venue_code">
                            <el-input class="w-[280px]" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="新玩家参与" prop="merchant_code">
                    <el-checkbox-group :max="1">
                        <el-checkbox v-model="checked2">不限制</el-checkbox>
                        <el-checkbox v-model="checked2">是</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="老玩家参与" prop="merchant_code">
                    <el-checkbox-group :max="1">
                        <el-checkbox v-model="checked2">VIP1</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                        <el-checkbox v-model="checked2">VIP2</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="特定玩家参与" prop="merchant_code">
                    <el-checkbox-group :max="1">
                        <el-checkbox v-model="checked2">不限制</el-checkbox>
                        <el-checkbox v-model="checked2">是</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="任务时间" prop="maintain_start">
                    <el-date-picker type="datetimerange" range-separator="-" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import upload from '@/components/upload/index.vue'
import feedback from '@/utils/feedback'
import type { FormInstance } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcVenueLists = ref<responseDataType[gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([]); // 新增变量
const selectedRole = ref<string[]>([]);
const requsetType = ref<number>(0)
const requsetOtherType = ref<number>(0)
const checked2 = ref(true)

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑商户' : '添加商户'
})

const formData = reactive({

})

const formRules = reactive({

})
const handleSubmit = async () => {
    await formRef.value?.validate()
    // if (mode.value == 'edit') {
    //   await requestGameManageInfo(`${PortName.fcMerchantVenue}/${PortType.update}`, formData);
    // } else {
    //   let { id, ...params } = formData;
    //   await requestGameManageInfo(`${PortName.fcMerchantVenue}/${PortType.save}`, params);
    // }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const handleUploadChange = (url: string) => {
    // formData.img_icon = url || "";
}

const handleUploadOtherChange = (url: string) => {
    // formData.img_bar = url || "";
}

const handleVenueChange = (selectedValue: string) => {
    const selectedVenue = fcVenueLists.value.find(item => item.id === selectedValue);
    if (selectedVenue) {
        //   formData.venue_name = selectedVenue.venue_name;
        //   formData.venue_id = selectedVenue.id;
        //   formData.venue_code = selectedVenue.venue_code;
    }
};

const open = (type = 'add') => {
    mode.value = type
    console.log(type)
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }

    // for (const key of formData.game_type.split(",")) {
    //   selectedRole.value.push(gameTypeMap[key])
    // }
}

const gameTypeMap: { [key: string]: string } = {
    "chess": '棋牌',
    "elecgame": '电游',
    "live": '真人',
    "sport": '体育',
    "esport": '电竞',
    "lottery": '彩票',
    "fish": '捕鱼',
};

const gameTypeMapKey: { [key: string]: string } = {
    "棋牌": 'chess',
    "电游": 'elecgame',
    "真人": 'live',
    "体育": 'sport',
    "电竞": 'esport',
    "彩票": 'lottery',
    "捕鱼": 'fish',
};

const handleRoleChange = (selectedValues: string[]) => {
    // let arr = [];
    // for (const key of selectedValues) {
    //   arr.push(gameTypeMapKey[key])
    // }
    // formData.game_type = arr.join(",");
    // console.log(formData.game_type);
};
const getFcVenueLists = async () => { // 新增函数
    await requestGameManageInfo(gameManageApi.fcVenueFindPage, {}).then((res) => {
        fcVenueLists.value = res.data;
    });
}

const getfcMerchantLists = async () => { // 新增函数
    await requestGameManageInfo(gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantLists.value = res.data;
    });
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getFcVenueLists();
    getfcMerchantLists();
});
</script>

<style scoped>
/* 添加自定义样式 */
.custom-upload {
    border: 2px dashed #409EFF;
    border-radius: 8px;
    padding: 10px;
}
</style>