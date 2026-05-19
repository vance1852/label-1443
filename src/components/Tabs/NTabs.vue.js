import { computed, provide, ref, watch, nextTick, onMounted } from 'vue';
const props = withDefaults(defineProps(), {
    vertical: false,
    closable: false,
});
const emit = defineEmits();
// Dev warnings
if (import.meta.env.DEV) {
    if (props.tabs.length === 0) {
        console.warn('[NexaUI/Tabs] tabs array is empty');
    }
    if (props.modelValue && !props.tabs.find(t => t.key === props.modelValue)) {
        console.warn(`[NexaUI/Tabs] modelValue "${props.modelValue}" does not match any tab key`);
    }
}
const activeKey = ref(props.modelValue || props.tabs[0]?.key);
const tabListRef = ref(null);
const indicatorStyle = ref({});
watch(() => props.modelValue, (val) => {
    if (val)
        activeKey.value = val;
});
watch(() => activeKey.value, () => {
    nextTick(updateIndicator);
});
watch(() => props.tabs, () => {
    nextTick(updateIndicator);
}, { deep: true });
onMounted(() => {
    nextTick(updateIndicator);
});
function updateIndicator() {
    if (!tabListRef.value)
        return;
    const activeBtn = tabListRef.value.querySelector('[aria-selected="true"]');
    if (!activeBtn) {
        indicatorStyle.value = { opacity: '0' };
        return;
    }
    const listRect = tabListRef.value.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (props.vertical) {
        indicatorStyle.value = {
            height: `${btnRect.height}px`,
            width: '2px',
            top: `${btnRect.top - listRect.top}px`,
            left: '0px',
            opacity: '1',
        };
    }
    else {
        indicatorStyle.value = {
            width: `${btnRect.width}px`,
            height: '2px',
            left: `${btnRect.left - listRect.left}px`,
            bottom: '0px',
            opacity: '1',
        };
    }
}
function selectTab(key) {
    activeKey.value = key;
    emit('update:modelValue', key);
}
function closeTab(key) {
    emit('close', key);
}
function isTabClosable(tab) {
    if (tab.closable !== undefined)
        return tab.closable;
    return props.closable;
}
// Keyboard navigation
function handleKeydown(e) {
    const enabledTabs = props.tabs.filter(t => !t.disabled);
    const currentIdx = enabledTabs.findIndex(t => t.key === activeKey.value);
    if (currentIdx === -1)
        return;
    let nextIdx = -1;
    const isHorizontal = !props.vertical;
    if ((isHorizontal && e.key === 'ArrowRight') || (!isHorizontal && e.key === 'ArrowDown')) {
        e.preventDefault();
        nextIdx = (currentIdx + 1) % enabledTabs.length;
    }
    else if ((isHorizontal && e.key === 'ArrowLeft') || (!isHorizontal && e.key === 'ArrowUp')) {
        e.preventDefault();
        nextIdx = (currentIdx - 1 + enabledTabs.length) % enabledTabs.length;
    }
    else if (e.key === 'Home') {
        e.preventDefault();
        nextIdx = 0;
    }
    else if (e.key === 'End') {
        e.preventDefault();
        nextIdx = enabledTabs.length - 1;
    }
    if (nextIdx >= 0) {
        selectTab(enabledTabs[nextIdx].key);
        // Focus the new active tab button
        nextTick(() => {
            if (!tabListRef.value)
                return;
            const buttons = tabListRef.value.querySelectorAll('[role="tab"]:not([aria-disabled="true"])');
            buttons[nextIdx]?.focus();
        });
    }
}
provide('activeTab', activeKey);
const containerClasses = computed(() => [
    'flex',
    props.vertical ? 'flex-row gap-6' : 'flex-col',
]);
const tabListClasses = computed(() => [
    'relative flex',
    props.vertical ? 'flex-col gap-1' : 'gap-1 border-b border-surface-200',
]);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    vertical: false,
    closable: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.containerClasses) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ onKeydown: (__VLS_ctx.handleKeydown) },
    ref: "tabListRef",
    ...{ class: (__VLS_ctx.tabListClasses) },
    role: "tablist",
    'aria-orientation': (__VLS_ctx.vertical ? 'vertical' : 'horizontal'),
});
/** @type {typeof __VLS_ctx.tabListRef} */ ;
for (const [tab] of __VLS_getVForSourceType((__VLS_ctx.tabs))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                !tab.disabled && __VLS_ctx.selectTab(tab.key);
            } },
        key: (tab.key),
        role: "tab",
        'aria-selected': (__VLS_ctx.activeKey === tab.key),
        'aria-disabled': (tab.disabled),
        tabindex: (__VLS_ctx.activeKey === tab.key ? 0 : -1),
        ...{ class: ([
                'relative inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium nexa-transition nexa-focus-ring',
                __VLS_ctx.activeKey === tab.key
                    ? 'text-primary-600'
                    : 'text-surface-500 hover:text-surface-700',
                tab.disabled && 'opacity-50 cursor-not-allowed',
            ]) },
    });
    if (tab.icon) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
            ...{ class: (tab.icon) },
        });
    }
    (tab.label);
    if (__VLS_ctx.isTabClosable(tab)) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.isTabClosable(tab)))
                        return;
                    __VLS_ctx.closeTab(tab.key);
                } },
            ...{ class: "inline-flex items-center justify-center w-4 h-4 ml-1 rounded-full hover:bg-surface-200 text-surface-400 hover:text-surface-600 nexa-transition" },
            role: "button",
            'aria-label': (`Close ${tab.label}`),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
            ...{ class: "w-3 h-3" },
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
            'stroke-linecap': "round",
            'stroke-linejoin': "round",
            'stroke-width': "2",
            d: "M6 18L18 6M6 6l12 12",
        });
    }
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
    ...{ class: "absolute bg-primary-500 rounded-full nexa-transition pointer-events-none" },
    ...{ style: (__VLS_ctx.indicatorStyle) },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "flex-1 pt-4" },
    role: "tabpanel",
});
var __VLS_0 = {
    activeKey: (__VLS_ctx.activeKey),
};
/** @type {__VLS_StyleScopedClasses['relative']} */ ;
/** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-focus-ring']} */ ;
/** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-surface-200']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['w-3']} */ ;
/** @type {__VLS_StyleScopedClasses['h-3']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-primary-500']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
/** @type {__VLS_StyleScopedClasses['pt-4']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            activeKey: activeKey,
            tabListRef: tabListRef,
            indicatorStyle: indicatorStyle,
            selectTab: selectTab,
            closeTab: closeTab,
            isTabClosable: isTabClosable,
            handleKeydown: handleKeydown,
            containerClasses: containerClasses,
            tabListClasses: tabListClasses,
        };
    },
    emits: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    emits: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
