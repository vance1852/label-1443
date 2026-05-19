import { computed, ref, onMounted, onUnmounted } from 'vue';
const props = withDefaults(defineProps(), {
    separator: '/',
    maxItems: 0,
    collapseOnMobile: true,
});
const emit = defineEmits();
const showDropdown = ref(false);
const isMobile = ref(false);
// Check if we should collapse based on maxItems or mobile
const shouldCollapse = computed(() => {
    if (props.maxItems > 0 && props.items.length > props.maxItems)
        return true;
    if (props.collapseOnMobile && isMobile.value && props.items.length > 2)
        return true;
    return false;
});
// Get visible items when collapsed
const visibleItems = computed(() => {
    if (!shouldCollapse.value)
        return props.items;
    const maxVisible = isMobile.value ? 2 : (props.maxItems || 3);
    if (props.items.length <= maxVisible)
        return props.items;
    // Show first item, ellipsis, and last items
    const first = props.items.slice(0, 1);
    const last = props.items.slice(-(maxVisible - 1));
    return [...first, { label: '...', isEllipsis: true }, ...last];
});
// Get collapsed/hidden items for dropdown
const collapsedItems = computed(() => {
    if (!shouldCollapse.value)
        return [];
    const maxVisible = isMobile.value ? 2 : (props.maxItems || 3);
    return props.items.slice(1, props.items.length - (maxVisible - 1));
});
function handleResize() {
    isMobile.value = window.innerWidth < 640;
}
function toggleDropdown() {
    showDropdown.value = !showDropdown.value;
}
function handleItemClick(item, index) {
    if (item.isEllipsis) {
        toggleDropdown();
        return;
    }
    showDropdown.value = false;
    // Find actual index in original items
    const actualIndex = props.items.findIndex(i => i.label === item.label && i.href === item.href);
    emit('click', item, actualIndex >= 0 ? actualIndex : index);
}
function handleCollapsedItemClick(item, index) {
    showDropdown.value = false;
    const actualIndex = props.items.findIndex(i => i.label === item.label && i.href === item.href);
    emit('click', item, actualIndex >= 0 ? actualIndex : index + 1);
}
onMounted(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
});
onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    separator: '/',
    maxItems: 0,
    collapseOnMobile: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.nav, __VLS_intrinsicElements.nav)({
    'aria-label': "Breadcrumb",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.ol, __VLS_intrinsicElements.ol)({
    ...{ class: "flex items-center gap-1.5 text-sm" },
});
for (const [item, index] of __VLS_getVForSourceType((__VLS_ctx.visibleItems))) {
    (index);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
        ...{ class: "flex items-center gap-1.5" },
    });
    if (item.isEllipsis) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "relative" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (__VLS_ctx.toggleDropdown) },
            ...{ class: "flex items-center justify-center w-6 h-6 rounded hover:bg-surface-100 text-surface-400 hover:text-surface-600 nexa-transition" },
            'aria-label': "Show more breadcrumbs",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
            ...{ class: "i-mdi-dots-horizontal w-4 h-4" },
        });
        const __VLS_0 = {}.Transition;
        /** @type {[typeof __VLS_components.Transition, typeof __VLS_components.Transition, ]} */ ;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
            name: "dropdown",
        }));
        const __VLS_2 = __VLS_1({
            name: "dropdown",
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        __VLS_3.slots.default;
        if (__VLS_ctx.showDropdown) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "absolute top-full left-0 mt-1 py-1 bg-white rounded-lg shadow-lg ring-1 ring-black/5 min-w-32 z-dropdown" },
            });
            for (const [collapsedItem, cIndex] of __VLS_getVForSourceType((__VLS_ctx.collapsedItems))) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
                    ...{ onClick: (...[$event]) => {
                            if (!(item.isEllipsis))
                                return;
                            if (!(__VLS_ctx.showDropdown))
                                return;
                            __VLS_ctx.handleCollapsedItemClick(collapsedItem, cIndex);
                        } },
                    key: (cIndex),
                    ...{ class: "w-full px-3 py-2 text-left text-sm text-surface-600 hover:bg-surface-50 hover:text-surface-900 nexa-transition" },
                });
                if (collapsedItem.icon) {
                    __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
                        ...{ class: (collapsedItem.icon) },
                        ...{ class: "mr-2" },
                    });
                }
                (collapsedItem.label);
            }
        }
        var __VLS_3;
    }
    else {
        const __VLS_4 = ((item.href ? 'a' : 'span'));
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
            ...{ 'onClick': {} },
            href: (item.href),
            ...{ class: ([
                    'flex items-center gap-1 nexa-transition px-1.5 py-1 rounded',
                    index === __VLS_ctx.visibleItems.length - 1
                        ? 'text-surface-900 font-medium'
                        : 'text-surface-500 hover:text-primary-600 hover:bg-surface-50 cursor-pointer',
                ]) },
            'aria-current': (index === __VLS_ctx.visibleItems.length - 1 ? 'page' : undefined),
        }));
        const __VLS_6 = __VLS_5({
            ...{ 'onClick': {} },
            href: (item.href),
            ...{ class: ([
                    'flex items-center gap-1 nexa-transition px-1.5 py-1 rounded',
                    index === __VLS_ctx.visibleItems.length - 1
                        ? 'text-surface-900 font-medium'
                        : 'text-surface-500 hover:text-primary-600 hover:bg-surface-50 cursor-pointer',
                ]) },
            'aria-current': (index === __VLS_ctx.visibleItems.length - 1 ? 'page' : undefined),
        }, ...__VLS_functionalComponentArgsRest(__VLS_5));
        let __VLS_8;
        let __VLS_9;
        let __VLS_10;
        const __VLS_11 = {
            onClick: (...[$event]) => {
                if (!!(item.isEllipsis))
                    return;
                __VLS_ctx.handleItemClick(item, index);
            }
        };
        __VLS_7.slots.default;
        if (item.icon) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
                ...{ class: (item.icon) },
            });
        }
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "truncate max-w-24 sm:max-w-none" },
        });
        (item.label);
        var __VLS_7;
    }
    if (index < __VLS_ctx.visibleItems.length - 1) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            'aria-hidden': "true",
            ...{ class: "text-surface-300 flex-shrink-0" },
        });
        var __VLS_12 = {};
        __VLS_asFunctionalElement(__VLS_intrinsicElements.i)({
            ...{ class: "i-mdi-chevron-right w-4 h-4" },
        });
    }
}
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['relative']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['w-6']} */ ;
/** @type {__VLS_StyleScopedClasses['h-6']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-dots-horizontal']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['top-full']} */ ;
/** @type {__VLS_StyleScopedClasses['left-0']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
/** @type {__VLS_StyleScopedClasses['ring-black/5']} */ ;
/** @type {__VLS_StyleScopedClasses['min-w-32']} */ ;
/** @type {__VLS_StyleScopedClasses['z-dropdown']} */ ;
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-surface-50']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-surface-900']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['mr-2']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
/** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
/** @type {__VLS_StyleScopedClasses['px-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['truncate']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-24']} */ ;
/** @type {__VLS_StyleScopedClasses['sm:max-w-none']} */ ;
/** @type {__VLS_StyleScopedClasses['text-surface-300']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-shrink-0']} */ ;
/** @type {__VLS_StyleScopedClasses['i-mdi-chevron-right']} */ ;
/** @type {__VLS_StyleScopedClasses['w-4']} */ ;
/** @type {__VLS_StyleScopedClasses['h-4']} */ ;
// @ts-ignore
var __VLS_13 = __VLS_12;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            showDropdown: showDropdown,
            visibleItems: visibleItems,
            collapsedItems: collapsedItems,
            toggleDropdown: toggleDropdown,
            handleItemClick: handleItemClick,
            handleCollapsedItemClick: handleCollapsedItemClick,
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
