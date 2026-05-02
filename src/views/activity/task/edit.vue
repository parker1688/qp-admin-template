<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="商户名称" prop="merchant_code" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code" @change='getfcPayChannelOut'>
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="任务类型" prop="type">
                    <el-select class="w-[280px]" v-model="formData.type"
                        :disabled="mode.valueOf() == 'edit' && status.valueOf() == 1" @change='handleTypeChange'>
                        <el-option :value="1" label="每日任务"></el-option>
                        <el-option :value="2" label="充值任务"></el-option>
                        <el-option :value="3" label="电子任务"></el-option>
                        <el-option :value="4" label="棋牌任务"></el-option>
                        <el-option :value="5" label="捕鱼任务"></el-option>
                        <el-option :value="6" label="体育任务"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="任务目标" prop="subtype">
                    <el-select class="w-[280px]" v-model="formData.subtype"
                        :disabled="mode.valueOf() == 'edit' && status.valueOf() == 1">
                        <el-option v-if="formData.type == 1 || formData.type == 2" :value="1" label="累计充值"></el-option>
                        <el-option :value="2" v-if="formData.type != 2" label="累计投注"></el-option>
                        <el-option :value="3" v-if="formData.type != 2" label="累计亏损"></el-option>
                        <el-option :value="4" v-if="formData.type != 2" label="累计盈利"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="任务名称" prop="name">
                    <el-input class="w-[280px]" v-model="formData.name" />
                </el-form-item>
                <!-- <el-form-item label="任务简介" prop="intro">
                    <el-input class="w-[580px]" v-model="formData.intro" :autosize="{ minRows: 2, maxRows: 12 }"
                        type="textarea" placeholder="任务简介" />
                </el-form-item> -->
                <el-form-item label="任务详情" prop="detail">
                    <Editor class="w-[580px]" v-model="formData.detail" />
                </el-form-item>
                <!-- <el-form-item label="排序" v-if="mode.valueOf() == 'edit'" prop="sort">
                    <el-input class="w-[280px]" v-model.number="formData.sort" />
                </el-form-item>
                <el-row v-if="mode.valueOf() == 'edit'">
                    <el-col :span="12">
                        <el-form-item label="任务额度" prop="amount">
                            <el-input class="w-[280px]" v-model.number="formData.amount" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="奖励额度" prop="bonus_amount">
                            <el-input class="w-[280px]" v-model.number="formData.bonus_amount" />
                        </el-form-item>
                    </el-col>
                </el-row> -->
                <el-form-item label=" " prop="multilist">
                    <div class="mb-2" v-for="(item, index) in formData.multilist">
                        <el-row>
                            <el-col :span="8" align="left"><el-text>排序</el-text></el-col>
                            <el-col :span="8" align="left"><el-text>任务额度</el-text> </el-col>
                            <el-col :span="8" align="left"><el-text>奖励额度</el-text></el-col>
                        </el-row>
                        <el-space>
                            <el-input class="w-[180px]" v-model.number="item.sort" placeholder="排序" />
                            <el-input class="w-[180px]" v-model.number="item.amount" placeholder="任务额度" />
                            <el-input class="w-[180px]" v-model.number="item.bonus_amount" placeholder="奖励额度" />
                            <el-button type="primary" @click="handlePush">插入</el-button>
                            <el-button type="danger" v-if="index != 0" @click="handleUnshift">删除</el-button>
                        </el-space>
                    </div>
                </el-form-item>
                <el-row>
                    <el-col :span="12">
                        <el-form-item v-if="formData.subtype != 1" label="参与游戏" prop="game_type">
                            <PulldownCheckbox :values="selcetArr" :options="gameTypeList"
                                :keysValueLabel="['value', 'value', 'label']" placeholder="选择游戏"
                                @change="handleGameTypeChange" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item v-if="formData.subtype != 1" label="参与厂商" prop="venue_code">
                            <PulldownCheckbox :values="selcetFcVenueArr" :options="fcVenueLists"
                                :keysValueLabel="['venue_code', 'venue_code', 'venue_name']" placeholder="选择厂商"
                                @change="handleVenueChange" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="充值渠道" v-if="formData.subtype == 1" prop="channel_code">
                    <el-select class="w-[280px]" v-model="formData.channel_code" placeholder="全部渠道">
                        <el-option label="全部渠道" value="" />
                        <el-option v-for="item in fcPayChannelOutLists" :label="item.channel_name"
                            :value="item.channel_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="包含游戏" v-if="formData.subtype != 1" prop="include_game_codes">
                    <el-tree-select v-model="sitValue" :lazy="true" :load="load" :props="props" :data="cacheData"
                        :render-after-expand="false" node-key="value" multiple />
                </el-form-item>
                <el-form-item label="屏蔽游戏" v-if="formData.subtype != 1" prop="exclude_game_codes">
                    <el-tree-select v-model="outValue" :lazy="true" :load="load" :props="props" :data="cacheData"
                        :render-after-expand="false" node-key="value" multiple />
                </el-form-item>
                <el-form-item label="活动周期" prop="cycle">
                    <el-radio-group v-model="formData.cycle">
                        <el-radio :value="0" :disabled="formData.type == 1">永久</el-radio>
                        <el-radio :value="1">自然日</el-radio>
                        <el-radio :value="2" :disabled="formData.type == 1">自然周</el-radio>
                        <el-radio :value="3" :disabled="formData.type == 1">自然月</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="开启状态" prop="status">
                    <el-radio-group v-model="formData.status" @change='taskStatusChange'>
                        <el-radio :value="1">开启</el-radio>
                        <el-radio :value="2">关闭</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="formData.type != 1" label="任务时间" prop="maintain_start">
                    <el-date-picker type="datetimerange" start-placeholder="任务开始时间" end-placeholder="任务结束时间"
                        v-model="dateRange" @change="handleDateChange" :disabled="status.valueOf() == 1"
                        :disabledDate="dateOnly">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { formMetaProps, type FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import { activityApi, requestGameManageInfo } from "@/api/activity";
import * as gameManage from "@/api/gameManage";
import * as payment from "@/api/payment";
import { formatDate } from '@/utils/util';
import PulldownCheckbox from '@/components/pulldown-checkbox/index.vue';
//@ts-ignore
import Editor from '@/components/rich-text/index.vue';
import type { CheckboxValueType } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([])
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const fcPayChannelOutLists = ref<responseDataType[payment.paymentManageApi.fcPayChannelFindPage][]>([]);
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const dateOnly = (date: Date) => date < new Date();
const status = ref(0)
const selcetArr = ref<CheckboxValueType[]>([])
const selcetFcVenueArr = ref<CheckboxValueType[]>([])
const cacheData = ref<TreeNode[]>([])
const sitValue = ref<string[]>([])
const outValue = ref<string[]>([])

// 定义树节点类型
interface TreeNode {
    value?: string
    label?: string
    isLeaf?: boolean
    children?: TreeNode[],
    disabled?: boolean
}

const props = {
    label: 'label',
    children: 'children',
    isLeaf: 'isLeaf',
    value: 'value',
    disabled: 'disabled',
}

// 修改load方法实现三级树结构
const load = async (node: any, resolve: any) => {
    // 根节点：加载场馆列表
    if (node.level === 0) {
        if (selcetFcVenueArr.value && selcetFcVenueArr.value.length > 0) {
            const venues: TreeNode[] = selcetFcVenueArr.value.map(item => {
                const venue = fcVenueLists.value.find(info => info.venue_code === item);
                return {
                    value: venue?.venue_code,
                    label: venue?.venue_name
                };
            }).filter(item => item.value && item.label) as TreeNode[];
            return resolve(venues);
        } else {
            return resolve([]);
        }
    }

    // 第二级：加载游戏类型
    if (node.level === 1) {
        if (selcetArr.value && selcetArr.value.length > 0) {
            const gameTypes: TreeNode[] = selcetArr.value.map(item => {
                const gameType = gameTypeList.find(info => info.value === item);
                return {
                    value: gameType?.value,
                    label: gameType?.label
                };
            }).filter(item => item.value && item.label) as TreeNode[];
            return resolve(gameTypes);
        } else {
            return resolve([]);
        }
    }

    // 第三级：根据场馆和游戏类型加载具体游戏
    if (node.level === 2) {
        // 获取第一级节点(venue_code)和第二级节点(game_type)的值
        const venueCode = node.parent.data.value;
        const gameType = node.data.value;
        await gameManage.requestGameManageInfo(
            gameManage.gameManageApi.fcVenueGameFindPage,
            {
                current: 1,
                pageSize: 300,
                venue_code: venueCode,
                game_type: gameType
            }
        ).then((res) => {
            const gameLists: TreeNode[] = res.data.map(item => ({
                value: item.game_code,
                label: item.game_name,
                isLeaf: true
            }))
            return resolve(gameLists)
        });
    }

    if (node.level === 2 && node.childNodes.length == 0) {
        node.isLeaf = false;
    }
}

const gameTypeList = [
    { label: '棋牌', value: "chess" },
    { label: '电游', value: "elecgame" },
    { label: '真人', value: "live" },
    { label: '体育', value: "sport" },
    { label: '电竞', value: "esport" },
    { label: '彩票', value: "lottery" },
    { label: '捕鱼', value: "fish" },
]

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑任务' : '添加任务'
})

const formData = reactive<requsetDataType[activityApi.dailyTaskUpdate]>({
    id: "",//	ID
    merchant_code: "",//	商户code
    type: 1,//	任务大类（1 每日任务；2 充值任务；3 电子任务；4 棋牌任务；5 捕鱼任务；6 体育任务）
    subtype: 1,//	任务目标（1 累计充值；2 累计投注；3 累计亏损；4 累计盈利）
    name: "",//	任务名称
    sort: 0,//	排序
    intro: "",//	任务简介
    detail: "",//	任务详情
    amount: 1,//	任务额度
    bonus_amount: 1,//	奖励额度
    game_type: "",//	参与游戏
    venue_code: "",//	参与厂商
    channel_code: "",//	充值渠道
    start_at: "",//	任务开始时间（注：当非必填时前端该字段默认请设置为null）
    end_at: "",//	任务结束时间（注：当非必填时前端默认请设置为null）
    status: 1,//	状态（1 进行中；2 已结束）
    include_game_codes: "",//	包含游戏
    exclude_game_codes: "",//	屏蔽游戏
    cycle: 1,//	周期（0 永久；1 自然日；2 自然周；3 自然月）
    multilist: [{ id: "", sort: undefined, amount: undefined, bonus_amount: undefined }],
})

const formRules: any = reactive({
    merchant_code: [
        { required: true, message: '请选择商户', trigger: 'blur' }
    ],
    type: [
        { required: true, message: '请选择任务类型', trigger: 'change' }
    ],
    subtype: [
        { required: true, message: '请选择任务目标', trigger: 'change' }
    ],
    name: [
        { required: true, message: '请输入任务名称', trigger: 'blur' }
    ],
    sort: [
        { required: true, message: '请输入任务排序', trigger: 'blur' },
        { pattern: /^\d+$/, message: '排序必须为数字', trigger: 'blur' }
    ],
    intro: [
        { required: true, message: '请输入任务简介', trigger: 'blur' }
    ],
    detail: [
        { required: true, message: '请输入任务详情', trigger: 'blur' }
    ],
    amount: [
        { required: true, message: '请输入任务额度', trigger: 'blur' },
        { pattern: /^[1-9]\d*$/, message: '额度必须为正整数', trigger: 'blur' }
    ],
    bonus_amount: [
        { required: true, message: '请输入奖励额度', trigger: 'blur' },
        { pattern: /^[1-9]\d*$/, message: '额度必须为正整数', trigger: 'blur' }
    ],
    multilist: [
        {
            validator: (rule: any, value: any, callback: any) => {
                if (mode.value !== 'edit' && (!value || value.length === 0 || value.some((item: any) =>
                    item.sort === undefined || item.sort === null || item.sort === '' ||
                    item.amount === undefined || item.amount === null || item.amount === '' || item.amount == 0 ||
                    item.bonus_amount === undefined || item.bonus_amount === null || item.bonus_amount === '' || item.bonus_amount == 0
                ))) {
                    callback(new Error('请确保新增任务额度信息完整且数值不能为0'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ]
});
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (formData.cycle == 1) {
        if (formData.start_at == "" || formData.end_at == "") {
            feedback.msgError('任务时间不能为空')
            return
        }
    }
    formData.game_type = selcetArr.value.join(',');
    formData.venue_code = selcetFcVenueArr.value.join(',');
    formData.include_game_codes = sitValue.value.join(',');
    formData.exclude_game_codes = outValue.value.join(',');
    if (mode.value == 'edit') {
        await requestGameManageInfo(activityApi.dailyTaskUpdate, formData).then((res) => {
            if (res.msg) {
                feedback.msgError(res.msg);
                return;
            }
        });
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(activityApi.dailyTaskSave, params).then((res) => {
            if (res.msg) {
                feedback.msgError(res.msg);
                return;
            }
        });
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}


const taskStatusChange = async (state: number) => {
    if (mode.value == 'edit') {
        if (state == 1) {
            dateRange.value = [null, null];
            formData.start_at = "";
            formData.end_at = "";
        } else if (dateRange.value[0] && dateRange.value[1]) {
            dateRange.value[1] = new Date();
            formData.end_at = formatDate(new Date());
        }
    } else {
        if (state == 2 && dateRange.value[1]) {
            dateRange.value[1] = new Date();
            formData.end_at = formatDate(new Date());
        }
    }
}

const open = (type = 'add') => {
    mode.value = type
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = async (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
    status.value = data["status"];
    if (data["include_game_codes"]) {
        formData.include_game_codes = data["include_game_codes"];
        sitValue.value = data["include_game_codes"].split(",");
    }
    if (data["exclude_game_codes"]) {
        formData.exclude_game_codes = data["exclude_game_codes"];
        outValue.value = data["exclude_game_codes"].split(",");
    }
    if (formData.game_type) {
        selcetArr.value = formData.game_type.split(",")
    }
    if (formData.venue_code)
        selcetFcVenueArr.value = formData.venue_code.split(",")
    if (formData.start_at && formData.end_at) {
        dateRange.value = [new Date(formData.start_at), new Date(formData.end_at)];
    } else {
        dateRange.value = [null, null];
    }
    cacheData.value = [];
    paserOneList();
    paserSecondList();

    let dataArr = [...cacheData.value];

    for (const info of dataArr) {
        if (info.value && info.children && info.children.length > 0) {
            for (const calcInfo of info.children) {
                if (!calcInfo.children) calcInfo.children = [];
                calcInfo.children = await parseThirdList(info.value, calcInfo.value);
            }
        }
    }
    cacheData.value = dataArr;
}

const handleTypeChange = async (val: number) => {
    switch (val) {
        case 1:
            formData.subtype = 1;
            formData.cycle = 1;
            break
        case 2:
            formData.subtype = 1;
            break;
        case 3:
        case 4:
        case 5:
        case 6:
            formData.subtype = 2;
            break;
    }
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


const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.start_at = formatDate(val[0]);
        formData.end_at = formatDate(val[1]);
        if (formData.status == 2) {
            dateRange.value[1] = new Date();
            formData.end_at = formatDate(new Date());
        }
    } else {
        formData.start_at = '';
        formData.end_at = '';
    }
};


const getFcVenueLists = async () => { // 新增函数
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 300 }).then((res) => {
        fcVenueLists.value = res.data;
    });
}

const getFcMerchantLists = async () => {
    const res = await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {
        current: 1,
        pageSize: 500
    })
    fcMerchantLists.value = res?.data || []
}

const getfcPayChannelOut = async (code: string) => { // 新增函数
    await payment.requestGameManageInfo(
        payment.paymentManageApi.fcPayChannelFindPage,
        { merchant_code: code }
    ).then((res) => {
        fcPayChannelOutLists.value = res.data;
    })
}

const handlePush = () => {
    formData.multilist.push({ sort: undefined, amount: undefined, bonus_amount: undefined })

}
const handleUnshift = () => {
    formData.multilist.pop()
}

const handleVenueChange = (data: CheckboxValueType[]) => {
    cacheData.value = [];
    selcetFcVenueArr.value = data;
    paserOneList();
    paserSecondList();
}

const handleGameTypeChange = (data: CheckboxValueType[]) => {
    cacheData.value = [];
    selcetArr.value = data;
    paserOneList();
    paserSecondList();
};

const paserOneList = () => {
    if (selcetFcVenueArr.value && selcetFcVenueArr.value.length > 0) {
        const venues: TreeNode[] = selcetFcVenueArr.value.map(item => {
            const venue = fcVenueLists.value.find(info => info.venue_code === item);
            return {
                value: venue?.venue_code,
                label: venue?.venue_name,
                isLeaf: false
            };
        }).filter(item => item.value && item.label) as TreeNode[];
        cacheData.value = venues;
    }
}

const paserSecondList = () => {
    if (cacheData.value.length != 0 && selcetArr.value && selcetArr.value.length > 0) {
        const gameTypes: TreeNode[] = selcetArr.value.map(item => {
            const gameType = gameTypeList.find(info => info.value === item);
            return {
                value: gameType?.value,
                label: gameType?.label,
                isLeaf: false
            };
        }).filter(item => item.value && item.label) as TreeNode[];
        for (const val of cacheData.value) {
            val.children = gameTypes;
        }
    }
    const oldValue = sitValue.value;
    const oldOutValue = outValue.value;
    sitValue.value = [];
    outValue.value = [];
    nextTick(() => {
        sitValue.value = oldValue;
        outValue.value = oldOutValue;
    });
};

const parseThirdList = async (venueCode: string, gameType?: string): Promise<TreeNode[]> => {
    try {
        const res = await gameManage.requestGameManageInfo(
            gameManage.gameManageApi.fcVenueGameFindPage,
            {
                current: 1,
                pageSize: 300,
                venue_code: venueCode,
                game_type: gameType
            }
        );
        return res.data.map(item => ({
            value: item.game_code,
            label: item.game_name,
            isLeaf: true
        }));
    } catch (error) {
        console.error('获取游戏列表失败:', error);
        return [];
    }
};

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getFcMerchantLists();
    getFcVenueLists();
});
</script>

<style scoped>
/* 添加自定义样式 */
.custom-upload {
    border: 2px dashed #409EFF;
    border-radius: 8px;
    padding: 10px;
}

:deep(.el-tree-select) {
    max-height: 200px !important;
    overflow-y: auto;
    width: 650px !important;
}

:deep(.el-tree-select .el-select-dropdown) {
    max-height: 200px !important;
}

:deep(.el-tree-select .el-tree) {
    max-height: 200px !important;
    overflow-y: auto;
}
</style>