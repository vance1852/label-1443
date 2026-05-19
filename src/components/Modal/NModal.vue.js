import { computed, ref, watch, onMounted, onUnmounted } from 'vue';
const props = withDefaults(defineProps(), {
    size: 'md',
    closable: true,
    closeOnOverlay: true,
    animation: 'scale',
    draggable: false,
    glass: true,
});
const emit = defineEmits();
const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
};
// Drag state
const isDragging = ref(false);
const dragOffset = ref({ x: 0, y: 0 });
const modalPosition = ref({ x: 0, y: 0 });
const modalRef = ref(null);
// Dev warnings
if (import.meta.env.DEV) {
    if (props.draggable && !props.title) {
        console.warn('[NexaUI/Modal] draggable requires a title (drag handle is on the title bar)');
    }
    if (!['fade', 'slide', 'scale'].includes(props.animation)) {
        console.warn(`[NexaUI/Modal] invalid animation "${props.animation}", expected "fade" | "slide" | "scale"`);
    }
}
// Dynamic motion config based on animation prop
const motionInitial = computed(() => {
    switch (props.animation) {
        case 'fade':
            return { opacity: 0 };
        case 'slide':
            return { opacity: 0, y: -40 };
        case 'scale':
        default:
            return { opacity: 0, scale: 0.9, y: -20 };
    }
});
const motionEnter = computed(() => {
    switch (props.animation) {
        case 'fade':
            return { opacity: 1, transition: { duration: 200 } };
        case 'slide':
            return { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } };
        case 'scale':
        default:
            return { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25, mass: 0.8 } };
    }
});
const motionLeave = computed(() => {
    switch (props.animation) {
        case 'fade':
            return { opacity: 0, transition: { duration: 150 } };
        case 'slide':
            return { opacity: 0, y: 20, transition: { duration: 150 } };
        case 'scale':
        default:
            return { opacity: 0, scale: 0.95, transition: { duration: 150 } };
    }
});
const modalClasses = computed(() => [
    'relative w-full rounded-2xl shadow-2xl ring-1 ring-white/20',
    props.glass ? 'bg-white/80 backdrop-blur-xl' : 'bg-white',
    sizeClasses[props.size],
]);
const modalStyle = computed(() => {
    if (!props.draggable)
        return {};
    return {
        transform: `translate(${modalPosition.value.x}px, ${modalPosition.value.y}px)`,
        cursor: isDragging.value ? 'grabbing' : 'default',
    };
});
function close() {
    emit('update:modelValue', false);
}
function onOverlayClick() {
    if (props.closeOnOverlay && !isDragging.value)
        close();
}
// Drag handlers
function startDrag(e) {
    if (!props.draggable)
        return;
    isDragging.value = true;
    dragOffset.value = {
        x: e.clientX - modalPosition.value.x,
        y: e.clientY - modalPosition.value.y,
    };
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', stopDrag);
}
function onDrag(e) {
    if (!isDragging.value)
        return;
    modalPosition.value = {
        x: e.clientX - dragOffset.value.x,
        y: e.clientY - dragOffset.value.y,
    };
}
function stopDrag() {
    isDragging.value = false;
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', stopDrag);
}
// ESC key handler
function handleKeydown(e) {
    if (e.key === 'Escape' && props.modelValue && props.closable) {
        close();
    }
}
// Reset position when modal opens
watch(() => props.modelValue, (val) => {
    if (val) {
        // Lock scroll without hiding scrollbar (prevent layout shift)
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = '0px';
        modalPosition.value = { x: 0, y: 0 };
    }
    else {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }
});
onMounted(() => {
    document.addEventListener('keydown', handleKeydown);
});
onUnmounted(() => {
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', stopDrag);
    document.removeEventListener('keydown', handleKeydown);
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    closable: true,
    closeOnOverlay: true,
    animation: 'scale',
    draggable: false,
    glass: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.Teleport;
/** @type {[typeof __VLS_components.Teleport, typeof __VLS_components.Teleport, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    to: "body",
}));
const __VLS_2 = __VLS_1({
    to: "body",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
const __VLS_4 = {}.Transition;
/** @type {[typeof __VLS_components.Transition, typeof __VLS_components.Transition, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    name: "modal-overlay",
}));
const __VLS_6 = __VLS_5({
    name: "modal-overlay",
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
if (__VLS_ctx.modelValue) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ onClick: (__VLS_ctx.onOverlayClick) },
        ...{ class: "fixed inset-0 z-modal flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" },
    });
    const __VLS_8 = {}.Transition;
    /** @type {[typeof __VLS_components.Transition, typeof __VLS_components.Transition, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        name: (`modal-${__VLS_ctx.animation}`),
    }));
    const __VLS_10 = __VLS_9({
        name: (`modal-${__VLS_ctx.animation}`),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    if (__VLS_ctx.modelValue) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ref: "modalRef",
            initial: (__VLS_ctx.motionInitial),
            enter: (__VLS_ctx.motionEnter),
            leave: (__VLS_ctx.motionLeave),
            ...{ class: (__VLS_ctx.modalClasses) },
            ...{ style: (__VLS_ctx.modalStyle) },
            role: "dialog",
            'aria-modal': "true",
        });
        __VLS_asFunctionalDirective(__VLS_directives.vMotion)(null, { ...__VLS_directiveBindingRestFields, }, null, null);
        /** @type {typeof __VLS_ctx.modalRef} */ ;
        if (__VLS_ctx.title || __VLS_ctx.closable) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ onMousedown: (__VLS_ctx.startDrag) },
                ...{ class: "flex items-center justify-between px-6 py-5" },
                ...{ class: (__VLS_ctx.draggable && 'cursor-grab select-none') },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
                ...{ class: "text-lg font-semibold text-surface-900" },
            });
            (__VLS_ctx.title);
            if (__VLS_ctx.closable) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
                    ...{ onClick: (__VLS_ctx.close) },
                    ...{ onMousedown: () => { } },
                    ...{ class: "text-surface-400 hover:text-surface-600 hover:bg-surface-100 nexa-transition nexa-focus-ring rounded-full p-1.5 -mr-1.5" },
                    ...{ class: (__VLS_ctx.draggable && 'cursor-pointer') },
                    'aria-label': "Close modal",
                });
                __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
                    ...{ class: "i-mdi-close w-4 h-4" },
                });
            }
        }
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "px-6 pb-6" },
            ...{ class: ({ 'pt-6': !__VLS_ctx.title && !__VLS_ctx.closable }) },
        });
        var __VLS_12 = {};
        if (__VLS_ctx.$slots.footer) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "flex items-center justify-end gap-3 px-6 py-4 bg-surface-50/80 rounded-b-2xl" },
            });
            var __VLS_14 = {};
        }
    }
    var __VLS_11;
}
var __VLS_7;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['fixed']} */ ;
/** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
/** @type {__VLS_StyleScopedClasses['z-modal']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-black/50']} */ ;
/** @type {__VLS_StyleScopedClasses['backdrop-blur-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-900']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-focus-ring']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['p-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['-mr-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-close']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['pb-6']} */ ;
/** @type {__VLS_StyleScopedClasses['pt-6']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-end']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-surface-50/80']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-b-2xl']} */ ;
// @ts-ignore
var __VLS_13 = __VLS_12, __VLS_15 = __VLS_14;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            modalRef: modalRef,
            motionInitial: motionInitial,
            motionEnter: motionEnter,
            motionLeave: motionLeave,
            modalClasses: modalClasses,
            modalStyle: modalStyle,
            close: close,
            onOverlayClick: onOverlayClick,
            startDrag: startDrag,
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
