import { computed, ref } from 'vue';
import { useId } from '@/composables/useId';
const props = withDefaults(defineProps(), {
    modelValue: '',
    type: 'text',
    disabled: false,
});
const emit = defineEmits();
const id = useId('input');
const showPassword = ref(false);
const inputType = computed(() => {
    if (props.type === 'password') {
        return showPassword.value ? 'text' : 'password';
    }
    return props.type;
});
const statusClasses = {
    success: '!ring-success-500 !ring-2',
    warning: '!ring-warning-500 !ring-2',
    error: '!ring-error-500 !ring-2',
    info: '!ring-info-500 !ring-2',
};
const helpTextColors = {
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    info: 'text-info-600',
};
const isSearch = computed(() => props.type === 'search');
const inputClasses = computed(() => [
    'w-full h-9 rounded-lg bg-white',
    'nexa-transition text-sm',
    'placeholder:text-surface-400',
    'ring-1 ring-surface-200',
    'focus:outline-none focus:ring-2 focus:ring-primary-500/30',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-surface-50',
    isSearch.value ? 'pl-9 pr-8' : 'px-3',
    props.type === 'password' ? 'pr-10' : '',
    props.status && statusClasses[props.status],
]);
function onInput(e) {
    emit('update:modelValue', e.target.value);
}
function onKeydown(e) {
    if (e.key === 'Enter' && isSearch.value) {
        emit('search', props.modelValue);
    }
}
function clearInput() {
    emit('update:modelValue', '');
    emit('clear');
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    modelValue: '',
    type: 'text',
    disabled: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "flex flex-col gap-1.5" },
});
if (__VLS_ctx.label) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
        for: (__VLS_ctx.id),
        ...{ class: "text-sm font-medium text-surface-700" },
    });
    (__VLS_ctx.label);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "relative" },
});
var __VLS_0 = {};
if (__VLS_ctx.isSearch) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        ...{ class: "w-4 h-4" },
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'stroke-linecap': "round",
        'stroke-linejoin': "round",
        'stroke-width': "2",
        d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    });
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    ...{ onInput: (__VLS_ctx.onInput) },
    ...{ onKeydown: (__VLS_ctx.onKeydown) },
    id: (__VLS_ctx.id),
    type: (__VLS_ctx.inputType),
    value: (__VLS_ctx.modelValue),
    placeholder: (__VLS_ctx.placeholder || (__VLS_ctx.isSearch ? '搜索...' : undefined)),
    disabled: (__VLS_ctx.disabled),
    ...{ class: (__VLS_ctx.inputClasses) },
    'aria-describedby': (__VLS_ctx.helpText ? `${__VLS_ctx.id}-help` : undefined),
    'aria-invalid': (__VLS_ctx.status === 'error'),
});
if (__VLS_ctx.isSearch && __VLS_ctx.modelValue) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (__VLS_ctx.clearInput) },
        type: "button",
        ...{ class: "absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 nexa-transition" },
        'aria-label': "Clear",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        ...{ class: "w-4 h-4" },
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
if (__VLS_ctx.type === 'password') {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.type === 'password'))
                    return;
                __VLS_ctx.showPassword = !__VLS_ctx.showPassword;
            } },
        type: "button",
        ...{ class: "absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600" },
        'aria-label': (__VLS_ctx.showPassword ? 'Hide password' : 'Show password'),
    });
    if (__VLS_ctx.showPassword) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
            ...{ class: "i-mdi-eye-off w-5 h-5" },
        });
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
            ...{ class: "i-mdi-eye w-5 h-5" },
        });
    }
}
var __VLS_2 = {};
if (__VLS_ctx.helpText) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        id: (`${__VLS_ctx.id}-help`),
        ...{ class: (['text-xs', __VLS_ctx.status ? __VLS_ctx.helpTextColors[__VLS_ctx.status] : 'text-surface-500']) },
    });
    (__VLS_ctx.helpText);
}
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-700']} */ ;
/** @type {__VLS_StyleScopedClasses['relative']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['left-3']} */ ;
/** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['pointer-events-none']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['right-3']} */ ;
/** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['right-3']} */ ;
/** @type {__VLS_StyleScopedClasses['top-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['-translate-y-1/2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-eye-off']} */ ;
/** @type {__VLS_StyleScopedClasses['w-5']} */ ;
/** @type {__VLS_StyleScopedClasses['h-5']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-eye']} */ ;
/** @type {__VLS_StyleScopedClasses['w-5']} */ ;
/** @type {__VLS_StyleScopedClasses['h-5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            id: id,
            showPassword: showPassword,
            inputType: inputType,
            helpTextColors: helpTextColors,
            isSearch: isSearch,
            inputClasses: inputClasses,
            onInput: onInput,
            onKeydown: onKeydown,
            clearInput: clearInput,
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
