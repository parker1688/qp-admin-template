<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='1100px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" width='1000px' :rules='formRules'>
                <el-form-item label="场馆名称" prop="venue_name">
                    <el-input class="w-[380px]" v-model='formData.venue_name' placeholder="请输入场馆名称" />
                </el-form-item>
                <el-form-item label="场馆编码" prop="venue_code">
                    <el-input class="w-[380px]" v-model='formData.venue_code' :disabled="mode.valueOf() == 'edit'"
                        placeholder="请输入场馆编码" />
                </el-form-item>
                <el-form-item label="场馆类型" prop="selectedRole">
                    <el-checkbox-group v-model="selectedRole" @change="handleRoleChange" class="w-[580px]">
                        <el-checkbox label="棋牌" />
                        <el-checkbox label="电游" />
                        <el-checkbox label="真人" />
                        <el-checkbox label="体育" />
                        <el-checkbox label="电竞" />
                        <el-checkbox label="彩票" />
                        <el-checkbox label="捕鱼" />
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="封面图标资源:" prop="coverIcons" />
                <el-row class="ml-[100px]">
                    <el-col :span="3" v-for="(item, index) in allType" :key="item"
                        v-show="selectedRoleType.includes(item)">
                        <div>
                            <upload @change="(url: string) => handleUploadChange(url, 1, item)" type="image"
                                v-model="placeholderData[item].img_icon" :limit="1" :showProgress="false"
                                :multiple="false" class="custom-upload">
                            </upload>
                            <el-text>({{ gameTypeMap[item] }}类型图片)</el-text>
                        </div>
                    </el-col>
                </el-row>
                <el-form-item label="封面图标资源链接:" />
                <el-row class="ml-[100px]">
                    <el-col :span="3" v-for="(item, index) in allType" :key="item"
                        v-show="selectedRoleType.includes(item)">
                        <div>
                            <el-input class="w-[100px]" v-model="placeholderData[item].link_icon" />
                            <br>
                            <el-text>({{ gameTypeMap[item] }}类型链接)</el-text>
                        </div>
                    </el-col>
                </el-row>
                <el-form-item label="导航栏图标资源:" prop="navIcons" />
                <el-row class="ml-[100px]">
                    <el-col :span="3" v-for="(item, index) in allType" :key="item"
                        v-show="selectedRoleType.includes(item)">
                        <div>
                            <upload type="image" v-model="placeholderData[item].img_bar"
                                @change="(url: string) => handleUploadChange(url, 2, item)" :limit="1"
                                :showProgress="false" :multiple="false" class="custom-upload">
                            </upload>
                            <el-text>({{ gameTypeMap[item] }}类型图片)</el-text>
                        </div>
                    </el-col>
                </el-row>
                <el-form-item label="导航栏图标资源链接:" />
                <el-row class="ml-[100px]">
                    <el-col :span="3" v-for="(item, index) in allType" :key="item"
                        v-show="selectedRoleType.includes(item)">
                        <div>
                            <el-input class="w-[100px]" v-model="placeholderData[item].link_bar" />
                            <br>
                            <el-text>({{ gameTypeMap[item] }}类型链接)</el-text>
                        </div>
                    </el-col>
                </el-row>
                <el-form-item label="状态" prop="status" class="mt-[20px]">
                    <el-select class="w-[380px]" v-model="formData.status">
                        <el-option label="开启" :value="1" />
                        <el-option label="关闭" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label="钱包类型" prop="venue_type">
                    <el-select class="w-[380px]" v-model="formData.venue_type">
                        <el-option label="转账钱包" :value="1" />
                        <el-option label="单一钱包" :value="2" />
                    </el-select>
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance, FormRules } from 'element-plus';

const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const allType = ref<string[]>(["chess", "elecgame", "live", "sport", "esport", "lottery", "fish"]);
const selectedRole = ref<string[]>([]);
const selectedRoleType = ref<string[]>([]);
const placeholderData = ref<{
    [key: string]: {
        game_type: string,//	场馆类型
        img_icon: string,//	场馆图片路径
        img_bar: string,//	场馆导航栏图片路径
        link_icon: string,//	场馆图片链接
        link_bar: string,//	场馆导航栏图片链接
    }
}>({});

const handleRoleChange = (selectedValues: string[]) => {
    selectedRoleType.value = selectedValues.map(item => gameTypeMapKey[item]);
};

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑场馆' : '添加场馆'
})

const formData = reactive<requsetDataType[gameManageApi.fcVenueUpdate]>({
    id: "",//	场馆id
    venue_name: "",//场馆名称
    venue_code: "",//场馆code
    venue_type: 1,//1：转账钱包 2：单一钱包
    status: 1,//状态 1:上线 2: 下线
    game_type_img: []
});

const resetFormState = () => {
    formData.id = "";
    formData.venue_name = "";
    formData.venue_code = "";
    formData.venue_type = 1;
    formData.status = 1;
    formData.game_type_img = [];

    selectedRole.value = [];
    selectedRoleType.value = [];

    allType.value.forEach((element) => {
        placeholderData.value[element] = {
            game_type: element,
            img_icon: "",
            img_bar: "",
            link_icon: "",
            link_bar: "",
        };
    });
};

const handleSubmit = async () => {
    await formRef.value?.validate()
    formData.game_type_img = [];
    formData.game_type_img = selectedRole.value
        .map(val => placeholderData.value[gameTypeMapKey[val]])
        .filter(Boolean);
    if (mode.value == 'edit') {
        await requestGameManageInfo(gameManageApi.fcVenueUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(gameManageApi.fcVenueSave, params);
    }
    feedback.msgSuccess('操作成功')
    popupRef.value?.close()
    emit('success')
}

const open = (type = 'add') => {
    mode.value = type;
    resetFormState();
    popupRef.value?.open();
}

const formRules: any = reactive({
    venue_name: [
        {
            required: true,
            message: '请输入场馆名称',
            trigger: ['blur', 'change']
        }
    ],
    venue_code: [
        {
            required: true,
            message: '请输入场馆编码',
            trigger: ['blur', 'change']
        },
        {
            pattern: /^[A-Z0-9a-z]+$/,
            message: '场馆编码必须为英文字母与数字',
            trigger: ['blur', 'change']
        }
    ],
    status: [
        {
            required: true,
            message: '请选择状态',
            trigger: ['change', 'blur']
        }
    ],
    venue_type: [
        {
            required: true,
            message: '请选择钱包类型',
            trigger: ['change', 'blur']
        }
    ],
    selectedRole: [
        {
            required: true,
            validator: (rule: any, value: any, callback: any) => {
                if (selectedRole.value.length === 0) {
                    callback(new Error('请至少选择一个场馆类型'));
                } else {
                    callback();
                }
            },
            trigger: ['change', 'blur']
        }
    ],
    coverIcons: [ // 封面图标资源验证
        {
            required: true,
            validator: (rule: any, value: any, callback: any) => {
                const missingTypes = selectedRoleType.value.filter(type =>
                    !placeholderData.value[type]?.img_icon
                );
                if (missingTypes.length > 0) {
                    callback(new Error(`请上传${missingTypes.map(t => gameTypeMap[t]).join(', ')}的封面图标`));
                } else {
                    callback();
                }
            },
            trigger: 'change'
        }
    ]
});

const setFormData = async (data: any) => {
    selectedRole.value = [];
    selectedRoleType.value = [];
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
    await requestGameManageInfo(gameManageApi.fcVenueImgFindByKey, {
        venue_code: formData.venue_code,
    }).then((res) => {
        if (res.data) {
            for (const val of res.data) {
                selectedRoleType.value.push(val.game_type);
                placeholderData.value[val.game_type] = {
                    game_type: val.game_type,
                    img_icon: val.img_icon,
                    img_bar: val.img_bar,
                    link_icon: val.link_icon,
                    link_bar: val.link_bar
                };
            }
            selectedRole.value = Array.from(new Set(selectedRoleType.value.map(item => gameTypeMap[item])));
        }
    });
}

const handleUploadChange = (url: string, type: number, key: string) => {
    if (type == 1) {
        placeholderData.value[key].img_icon = url || "";
    } else {
        placeholderData.value[key].img_bar = url || "";
    }
    // 手动触发表单验证
    formRef.value?.validateField(['coverIcons', 'navIcons']);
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

const handleClose = () => {
    resetFormState();
    emit('close')
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
});
</script>


<style scoped>
.custom-upload {
    margin-bottom: 10px;
}
</style>