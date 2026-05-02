<template>
    <div ref="chartRef" :style="{ width, height }"></div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import * as echarts from 'echarts';
import { debounce } from 'lodash-es';

interface ChartDataItem {
    name: string;
    value: number;
}

interface LineChartProps {
    width?: string;
    height?: string;
    chartData: ChartDataItem[];
    options?: echarts.EChartsOption;
    theme?: string | object;
}

const props = withDefaults(defineProps<LineChartProps>(), {
    width: '100%',
    height: '400px',
    options: () => ({}),
    theme: 'light'
});

const chartRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

// 默认配置
const defaultOptions: echarts.EChartsOption = {
    tooltip: {
        trigger: 'axis'
    },
    xAxis: {
        type: 'category',  // 明确指定为字面量类型
        boundaryGap: false
    },
    yAxis: {
        type: 'value'  // 同样明确指定
    },
    series: [{
        type: 'line',
        smooth: true,
        areaStyle: {}
    }] as echarts.LineSeriesOption[] 
};

// 初始化图表
const initChart = () => {
    if (!chartRef.value) {
        console.warn('Chart container not found');
        return;
    }

    try {
        // 先销毁旧实例
        chartInstance?.dispose();
        chartInstance = echarts.init(chartRef.value, props.theme);
        updateChart();
    } catch (error) {
        console.error('ECharts initialization failed:', error);
    }
};

// 更新图表配置
const updateChart = () => {
    if (!chartInstance) return;

    const xAxisData = props.chartData.map(item => item.name);
    const seriesData = props.chartData.map(item => item.value);

    // 修改1：重构finalOptions合并逻辑，优先使用props.options中的配置
    const finalOptions = {
        ...defaultOptions,
        ...props.options,  // 先合并props.options
        xAxis: {
            ...defaultOptions.xAxis,
            ...props.options?.xAxis,  // 合并xAxis配置
            data: xAxisData
        },
        series: [
            {
                //@ts-ignore
                ...defaultOptions.series[0] as echarts.LineSeriesOption,
                //@ts-ignore
                ...props.options?.series?.[0] as echarts.LineSeriesOption,  // 合并series配置
                data: seriesData
            }
        ]
    };

    // 修改2：优化图表更新逻辑
    chartInstance.clear();
    chartInstance.setOption(finalOptions, {
        notMerge: true,
        lazyUpdate: false,
        replaceMerge: ['xAxis', 'yAxis', 'series']  // 明确指定要替换的组件
    });
};

// 窗口resize处理
const handleResize = debounce(() => {
    chartInstance?.resize();
}, 200);

// 自动响应数据变化
watch(() => props.chartData, () => {
    updateChart();
}, { deep: true });

onMounted(() => {
    initChart();
    window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
    if (chartInstance) {
        chartInstance.dispose();
        chartInstance = null;
    }
});

// 暴露实例方法
defineExpose({
    getInstance: () => {
        if (!chartInstance) {
            console.warn('Chart instance is not initialized.');
        }
        return chartInstance;
    },
    resize: handleResize,
    dispose: () => {
        chartInstance?.dispose();
        chartInstance = null;
    }
});
</script>