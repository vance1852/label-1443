import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    variant: 'solid',
    size: 'md',
    disabled: false,
    loading: false,
    iconOnly: false,
});
const emit = defineEmits();
const sizeClasses = {
    xs: 'h-7 px-2.5 text-xs gap-1',
    sm: 'h-8 px-3 text-xs gap-1.5',
    md: 'h-9 px-4 text-sm gap-2',
    lg: 'h-10 px-5 text-sm gap-2',
    xl: 'h-11 px-6 text-base gap-2.5',
};
const iconOnlySizes = {
    xs: 'h-7 w-7',
    sm: 'h-8 w-8',
    md: 'h-9 w-9',
    lg: 'h-10 w-10',
    xl: 'h-11 w-11',
};
const variantClasses = {
    solid: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-sm',
    outline: 'bg-white text-surface-600 ring-1 ring-surface-200 hover:bg-surface-50 hover:ring-surface-300 active:bg-surface-100',
    ghost: 'text-surface-600 hover:bg-surface-100 active:bg-surface-200',
    text: 'text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline',
};
const classes = computed(() => [
    'inline-flex items-center justify-center font-medium rounded-lg',
    'nexa-transition nexa-focus-ring select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    props.iconOnly ? iconOnlySizes[props.size] : sizeClasses[props.size],
    variantClasses[props.variant],
]);
function handleClick(e) {
    if (!props.disabled && !props.loading) {
        emit('click', e);
    }
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'solid',
    size: 'md',
    disabled: false,
    loading: false,
    iconOnly: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.handleClick) },
    ...{ class: (__VLS_ctx.classes) },
    disabled: (__VLS_ctx.disabled || __VLS_ctx.loading),
    'aria-disabled': (__VLS_ctx.disabled || __VLS_ctx.loading),
    'aria-busy': (__VLS_ctx.loading),
});
if (__VLS_ctx.loading) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "animate-spin" },
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
        ...{ class: "i-mdi-loading w-4 h-4" },
    });
}
else {
    var __VLS_0 = {};
}
if (!__VLS_ctx.iconOnly) {
    var __VLS_2 = {};
}
var __VLS_4 = {};
/** @type {__VLS_StyleScopedClasses['animate-spin']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-loading']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            classes: classes,
            handleClick: handleClick,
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
