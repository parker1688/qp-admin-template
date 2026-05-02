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

interface FunnelChartProps {
    width?: string;
    height?: string;
    chartData: ChartDataItem[];
    options?: echarts.EChartsOption;
    theme?: string | object;
    title?: string;
}

const props = withDefaults(defineProps<FunnelChartProps>(), {
    width: '100%',
    height: '400px',
    options: () => ({}),
    theme: 'light',
    title: ''
});

const chartRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

// 默认配置
const defaultOptions: echarts.EChartsOption = {
    title: {
        text: props.title,
        left: 'center'
    },
    tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c} ({d}%)'
    },
    legend: {
        data: props.chartData.map(item => item.name),
        bottom: 10
    },
    series: [{
        name: props.title,
        type: 'funnel',
        left: '10%',
        top: 60,
        bottom: 60,
        width: '80%',
        min: 0,
        max: 100,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
            show: true,
            position: 'inside'
        },
        labelLine: {
            length: 10,
            lineStyle: {
                width: 1,
                type: 'solid'
            }
        },
        itemStyle: {
            borderColor: '#fff',
            borderWidth: 1
        },
        emphasis: {
            label: {
                fontSize: 16
            }
        },
        data: props.chartData
    }]
};

// 初始化图表
const initChart = () => {
    if (!chartRef.value) return;

    try {
        chartInstance?.dispose();
        chartInstance = echarts.init(chartRef.value, props.theme);
        updateChart();
    } catch (error) {
        console.error('Funnel chart initialization failed:', error);
    }
};

// 更新图表配置
const updateChart = () => {
    if (!chartInstance) return;

    const finalOptions = {
        ...defaultOptions,
        ...props.options,
        series: [{
            //@ts-ignore
            ...defaultOptions.series?.[0],
            //@ts-ignore
            ...props.options?.series?.[0],
            data: props.chartData
        }]
    };

    chartInstance.setOption(finalOptions, {
        notMerge: true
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

watch(() => props.title, () => {
    updateChart();
});

onMounted(() => {
    initChart();
    window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
    chartInstance?.dispose();
});

// 暴露实例方法
defineExpose({
    getInstance: () => chartInstance,
    resize: handleResize,
    dispose: () => {
        chartInstance?.dispose();
        chartInstance = null;
    }
});
</script>