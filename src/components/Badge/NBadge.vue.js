import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    max: 99,
    type: 'error',
    position: 'top-right',
    hidden: false,
});
const typeClasses = {
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
    info: 'bg-info-500',
};
const positionClasses = {
    'top-right': 'top-0 right-0 translate-x-1/3 -translate-y-1/3',
    'top-left': 'top-0 left-0 -translate-x-1/3 -translate-y-1/3',
    'bottom-right': 'bottom-0 right-0 translate-x-1/3 translate-y-1/3',
    'bottom-left': 'bottom-0 left-0 -translate-x-1/3 translate-y-1/3',
};
const dotPositionClasses = {
    'top-right': 'top-0 right-0',
    'top-left': 'top-0 left-0',
    'bottom-right': 'bottom-0 right-0',
    'bottom-left': 'bottom-0 left-0',
};
const displayValue = computed(() => {
    if (props.dot || props.value === undefined)
        return '';
    if (typeof props.value === 'number' && props.value > props.max) {
        return `${props.max}+`;
    }
    return String(props.value);
});
const badgeClasses = computed(() => [
    'absolute text-white text-xs font-medium',
    typeClasses[props.type],
    props.dot ? dotPositionClasses[props.position] : positionClasses[props.position],
    props.dot ? 'h-2.5 w-2.5 rounded-full ring-2 ring-white' : 'min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center',
]);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    max: 99,
    type: 'error',
    position: 'top-right',
    hidden: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "relative inline-flex" },
});
var __VLS_0 = {};
if (!__VLS_ctx.hidden) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.badgeClasses) },
    });
    (__VLS_ctx.displayValue);
}
/** @type {__VLS_StyleScopedClasses['relative']} */ ;
/** @type {__VLS_StyleScopedClasses['inline-flex']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            displayValue: displayValue,
            badgeClasses: badgeClasses,
        };
    },
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
