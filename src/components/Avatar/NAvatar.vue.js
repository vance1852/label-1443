import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    size: 'md',
    rounded: true,
});
const sizeClasses = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-14 w-14 text-lg',
};
const initials = computed(() => {
    if (!props.name)
        return '';
    return props.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
});
const classes = computed(() => [
    'relative inline-flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 text-primary-700 font-semibold overflow-hidden',
    sizeClasses[props.size],
    props.rounded ? 'rounded-full' : 'rounded-lg',
]);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    rounded: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.classes) },
});
if (__VLS_ctx.src) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.img)({
        src: (__VLS_ctx.src),
        alt: (__VLS_ctx.alt || __VLS_ctx.name),
        ...{ class: "h-full w-full object-cover" },
    });
}
else if (__VLS_ctx.name) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.initials);
}
else {
    var __VLS_0 = {};
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
        ...{ class: "i-carbon-user" },
    });
}
if (__VLS_ctx.online !== undefined) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
        ...{ class: ([
                'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
                __VLS_ctx.size === 'xs' ? 'h-1.5 w-1.5' : __VLS_ctx.size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5',
                __VLS_ctx.online ? 'bg-success-500' : 'bg-surface-300',
            ]) },
        'aria-label': (__VLS_ctx.online ? 'Online' : 'Offline'),
    });
}
/** @type {__VLS_StyleScopedClasses['h-full']} */ ;
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['object-cover']} */ ;
/** @type {__VLS_StyleScopedClasses['i-carbon-user']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['bottom-0']} */ ;
/** @type {__VLS_StyleScopedClasses['right-0']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['ring-2']} */ ;
/** @type {__VLS_StyleScopedClasses['ring-white']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            initials: initials,
            classes: classes,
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
