<template>
    <div class="edit-popup">
        <popup ref="popupRef" :title="popupTitle" :async="true" width="560px" @confirm="handleSubmit"
            @close="handleClose">
            <el-form ref="formRef" :model="formData" label-width="auto" :rules="formRules">
                <el-form-item label="商户" prop="merchant_code">
                    <el-select class="w-[360px]" v-model="formData.merchant_code" @change="handleMerchantChange"
                        placeholder="请选择商户">
                        <el-option v-for="item in fcMerchantList" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="标识(app_key)" prop="app_key">
                    <el-input class="w-[360px]" v-model="formData.app_key"
                        placeholder="如 telegramCustomer / domain1 / whatsappCustomer" clearable />
                </el-form-item>
                <el-form-item label="描述" prop="content">
                    <el-input class="w-[360px]" v-model="formData.content" placeholder="简短描述" clearable />
                </el-form-item>
                <el-form-item label="描述详情" prop="content_detail">
                    <el-input class="w-[360px]" v-model="formData.content_detail" type="textarea" :rows="3"
                        placeholder="详细描述（可选）" />
                </el-form-item>
                <el-form-item label="链接(app_link)" prop="app_link">
                    <el-input class="w-[360px]" v-model="formData.app_link" placeholder="https://..." clearable />
                </el-form-item>
                <el-form-item label="图片地址" prop="img_link">
                    <el-input class="w-[360px]" v-model="formData.img_link" placeholder="图片 URL（可选）" clearable />
                </el-form-item>
                <el-form-item label="下载地址" prop="download_link">
                    <el-input class="w-[360px]" v-model="formData.download_link" placeholder="APP 下载地址（可选）" clearable />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang="ts" setup>
import { siteLinkApi, requestSiteLinkInfo } from "@/api/siteLink";
import Popup from "@/components/popup/index.vue";
import feedback from "@/utils/feedback";
import type { FormInstance } from "element-plus";

const emit = defineEmits(["success", "close"]);
const formRef = shallowRef<FormInstance>();
const popupRef = shallowRef<InstanceType<typeof Popup>>();
const mode = ref("add");
const fcMerchantList = ref<any[]>([]);

const popupTitle = computed(() => (mode.value === "edit" ? "编辑站点链接" : "新增站点链接"));

const formData = reactive({
    id: "",
    app_key: "",
    app_link: "",
    content: "",
    content_detail: "",
    img_link: "",
    download_link: "",
    merchant_code: "",
});

const formRules: any = {
    merchant_code: [{ required: true, message: "请选择商户", trigger: "change" }],
    app_key: [
        { required: true, message: "标识不能为空", trigger: "blur" },
        { max: 100, message: "标识长度不能超过100字符", trigger: "blur" },
    ],
    app_link: [{ required: true, message: "链接不能为空", trigger: "blur" }],
};

const handleSubmit = async () => {
    await formRef.value?.validate();
    if (mode.value === "edit") {
        await requestSiteLinkInfo(siteLinkApi.fcSiteLinkUpdate, formData);
    } else {
        const { id, ...rest } = formData;
        await requestSiteLinkInfo(siteLinkApi.fcSiteLinkSave, rest);
    }
    feedback.msgSuccess("操作成功");
    popupRef.value?.close();
    emit("success");
};

const open = (type: string, merchants: any[]) => {
    mode.value = type;
    fcMerchantList.value = merchants;
    // reset
    Object.assign(formData, { id: "", app_key: "", app_link: "", content: "", content_detail: "", img_link: "", download_link: "", merchant_code: "" });
    popupRef.value?.open();
};

const handleMerchantChange = (_val: string) => {};

const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] !== undefined) {
            (formData as any)[key] = data[key];
        }
    }
};

const handleClose = () => { emit("close"); };

defineExpose({ open, setFormData });
</script>
