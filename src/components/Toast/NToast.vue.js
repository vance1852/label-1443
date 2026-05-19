import { computed, onMounted, ref } from 'vue';
const props = withDefaults(defineProps(), {
    type: 'info',
    position: 'top-right',
    duration: 3000,
    closable: true,
    showProgress: true,
});
const emit = defineEmits();
const visible = ref(true);
const progress = ref(100);
const typeConfig = {
    success: { icon: 'i-mdi-check', bg: 'bg-success-500', iconBg: 'bg-success-100 text-success-600' },
    error: { icon: 'i-mdi-close', bg: 'bg-error-500', iconBg: 'bg-error-100 text-error-600' },
    warning: { icon: 'i-mdi-alert', bg: 'bg-warning-500', iconBg: 'bg-warning-100 text-warning-600' },
    info: { icon: 'i-mdi-information', bg: 'bg-info-500', iconBg: 'bg-info-100 text-info-600' },
};
const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
};
// Spring animation based on position
const motionConfig = computed(() => {
    const isRight = props.position.includes('right');
    const isTop = props.position.includes('top');
    return {
        initial: {
            opacity: 0,
            x: isRight ? 100 : -100,
            y: isTop ? -20 : 20,
            scale: 0.9,
        },
        enter: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: { type: 'spring', stiffness: 400, damping: 30 },
        },
        leave: {
            opacity: 0,
            x: isRight ? 100 : -100,
            scale: 0.9,
            transition: { duration: 200 },
        },
    };
});
const classes = computed(() => [
    'fixed z-toast min-w-80 max-w-md p-4 rounded-xl shadow-lg',
    'bg-white/80 backdrop-blur-xl ring-1 ring-white/20',
    positionClasses[props.position],
]);
function close() {
    visible.value = false;
    emit('close');
}
onMounted(() => {
    if (props.duration > 0) {
        const interval = setInterval(() => {
            progress.value -= 100 / (props.duration / 100);
            if (progress.value <= 0) {
                clearInterval(interval);
                close();
            }
        }, 100);
    }
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    type: 'info',
    position: 'top-right',
    duration: 3000,
    closable: true,
    showProgress: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
if (__VLS_ctx.visible) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        initial: (__VLS_ctx.motionConfig.initial),
        enter: (__VLS_ctx.motionConfig.enter),
        leave: (__VLS_ctx.motionConfig.leave),
        ...{ class: (__VLS_ctx.classes) },
        role: "alert",
    });
    __VLS_asFunctionalDirective(__VLS_directives.vMotion)(null, { ...__VLS_directiveBindingRestFields, }, null, null);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex items-start gap-3" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (['flex items-center justify-center w-6 h-6 rounded-full', __VLS_ctx.typeConfig[__VLS_ctx.type].iconBg]) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
        ...{ class: ([__VLS_ctx.typeConfig[__VLS_ctx.type].icon, 'text-sm']) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "flex-1 text-sm text-surface-700 pt-0.5" },
    });
    (__VLS_ctx.message);
    if (__VLS_ctx.closable) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (__VLS_ctx.close) },
            ...{ class: "text-surface-400 hover:text-surface-600 hover:bg-surface-100 nexa-transition p-1 rounded-md -mr-1" },
            'aria-label': "Close",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
            ...{ class: "i-mdi-close w-4 h-4" },
        });
    }
    if (__VLS_ctx.showProgress && __VLS_ctx.duration > 0) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
            ...{ class: "absolute bottom-0 left-0 h-0.5 rounded-b-xl nexa-transition" },
            ...{ class: (__VLS_ctx.typeConfig[__VLS_ctx.type].bg) },
            ...{ style: ({ width: `${__VLS_ctx.progress}%` }) },
        });
    }
}
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-start']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['w-6']} */ ;
/** @type {__VLS_StyleScopedClasses['h-6']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-700']} */ ;
/** @type {__VLS_StyleScopedClasses['pt-0.5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['p-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-md']} */ ;
/** @type {__VLS_StyleScopedClasses['-mr-1']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-close']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['bottom-0']} */ ;
/** @type {__VLS_StyleScopedClasses['left-0']} */ ;
/** @type {__VLS_StyleScopedClasses['h-0.5']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-b-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            visible: visible,
            progress: progress,
            typeConfig: typeConfig,
            motionConfig: motionConfig,
            classes: classes,
            close: close,
        };
    },
    emits: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    emits: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
