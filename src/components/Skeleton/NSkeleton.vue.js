import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    variant: 'text',
    animation: 'pulse',
    rows: 1,
});
const baseClasses = computed(() => [
    'bg-surface-100',
    props.animation === 'pulse' && 'animate-pulse',
    props.animation === 'wave' && 'skeleton-wave',
    props.variant === 'circular' && 'rounded-full',
    props.variant === 'rectangular' && 'rounded-lg',
    props.variant === 'text' && 'rounded-md h-4',
]);
const style = computed(() => ({
    width: typeof props.width === 'number' ? `${props.width}px` : props.width,
    height: typeof props.height === 'number' ? `${props.height}px` : props.height,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'text',
    animation: 'pulse',
    rows: 1,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['skeleton-wave']} */ ;
// CSS variable injection 
// CSS variable injection end 
if (__VLS_ctx.rows > 1) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex flex-col gap-2" },
    });
    for (const [i] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
            key: (i),
            ...{ class: (__VLS_ctx.baseClasses) },
            ...{ style: ({ ...__VLS_ctx.style, width: i === __VLS_ctx.rows ? '80%' : __VLS_ctx.style.width }) },
        });
    }
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
        ...{ class: (__VLS_ctx.baseClasses) },
        ...{ style: (__VLS_ctx.style) },
    });
}
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            baseClasses: baseClasses,
            style: style,
        };
    },
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
