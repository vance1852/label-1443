import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    hoverable: false,
    clickable: false,
    bordered: false,
    shadow: 'sm',
    glass: false,
});
const emit = defineEmits();
const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
};
const classes = computed(() => [
    'rounded-xl overflow-hidden ring-1 ring-surface-200/80',
    'nexa-transition',
    props.glass ? 'bg-white/70 backdrop-blur-xl' : 'bg-white',
    shadowClasses[props.shadow],
    props.hoverable && 'hover:shadow-md hover:ring-surface-300',
    props.clickable && 'cursor-pointer active:scale-[0.99]',
]);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    hoverable: false,
    clickable: false,
    bordered: false,
    shadow: 'sm',
    glass: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickable && __VLS_ctx.emit('click', $event);
        } },
    ...{ onKeydown: (...[$event]) => {
            __VLS_ctx.clickable && __VLS_ctx.emit('click', $event);
        } },
    ...{ class: (__VLS_ctx.classes) },
    role: (__VLS_ctx.clickable ? 'button' : undefined),
    tabindex: (__VLS_ctx.clickable ? 0 : undefined),
});
if (__VLS_ctx.$slots.header) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "px-6 py-4" },
    });
    var __VLS_0 = {};
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "px-6 pb-6" },
    ...{ class: ({ 'pt-6': !__VLS_ctx.$slots.header }) },
});
var __VLS_2 = {};
if (__VLS_ctx.$slots.footer) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "px-6 py-4 bg-surface-50/50" },
    });
    var __VLS_4 = {};
}
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['pb-6']} */ ;
/** @type {__VLS_StyleScopedClasses['pt-6']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-surface-50/50']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            emit: emit,
            classes: classes,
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
