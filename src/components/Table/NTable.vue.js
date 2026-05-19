import { computed, ref, reactive, onMounted, onUnmounted } from 'vue';
export default ((__VLS_props, __VLS_ctx, __VLS_expose, __VLS_setup = (async () => {
    const props = withDefaults(defineProps(), {
        striped: false,
        compact: false,
        stickyHeader: false,
        virtualScroll: false,
        rowHeight: 52,
        visibleRows: 10,
        pageSize: 0,
        currentPage: 1,
    });
    const emit = defineEmits();
    const sortKey = ref(null);
    const sortOrder = ref('asc');
    const scrollTop = ref(0);
    const containerRef = ref(null);
    const page = ref(props.currentPage);
    // Dev warnings
    if (import.meta.env.DEV) {
        if (props.pageSize > 0 && props.virtualScroll) {
            console.warn('[NexaUI/Table] pageSize and virtualScroll should not be used together; pagination is disabled when virtualScroll is on');
        }
        if (props.columns.length === 0) {
            console.warn('[NexaUI/Table] columns array is empty, table will not render any data');
        }
    }
    // Filter state: key -> filter string
    const filters = reactive({});
    // Column width state for resizing
    const columnWidths = reactive({});
    // Initialize column widths from props
    props.columns.forEach(col => {
        if (col.width)
            columnWidths[String(col.key)] = col.width;
    });
    const hasFilters = computed(() => props.columns.some(c => c.filterable));
    // Filtering
    const filteredData = computed(() => {
        let result = props.data;
        for (const col of props.columns) {
            if (!col.filterable)
                continue;
            const f = filters[String(col.key)];
            if (!f)
                continue;
            const lower = f.toLowerCase();
            result = result.filter(row => {
                const val = row[col.key];
                if (val == null)
                    return false;
                return String(val).toLowerCase().includes(lower);
            });
        }
        return result;
    });
    // Sorting (on filtered data)
    const sortedData = computed(() => {
        if (!sortKey.value)
            return filteredData.value;
        const sk = sortKey.value;
        return [...filteredData.value].sort((a, b) => {
            const aVal = a[sk];
            const bVal = b[sk];
            const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            return sortOrder.value === 'asc' ? cmp : -cmp;
        });
    });
    // Pagination
    const isPaginated = computed(() => props.pageSize > 0 && !props.virtualScroll);
    const totalPages = computed(() => isPaginated.value ? Math.max(1, Math.ceil(sortedData.value.length / props.pageSize)) : 1);
    const paginatedData = computed(() => {
        if (!isPaginated.value)
            return sortedData.value;
        const start = (page.value - 1) * props.pageSize;
        return sortedData.value.slice(start, start + props.pageSize);
    });
    function goToPage(p) {
        if (p < 1 || p > totalPages.value)
            return;
        page.value = p;
        emit('update:currentPage', p);
    }
    // Virtual scroll calculations
    const totalHeight = computed(() => paginatedData.value.length * props.rowHeight);
    const startIndex = computed(() => Math.floor(scrollTop.value / props.rowHeight));
    const endIndex = computed(() => Math.min(startIndex.value + props.visibleRows + 2, paginatedData.value.length));
    const offsetY = computed(() => startIndex.value * props.rowHeight);
    const visibleData = computed(() => {
        if (!props.virtualScroll)
            return paginatedData.value;
        return paginatedData.value.slice(startIndex.value, endIndex.value);
    });
    const actualIndices = computed(() => {
        if (!props.virtualScroll)
            return paginatedData.value.map((_, i) => i);
        return Array.from({ length: endIndex.value - startIndex.value }, (_, i) => startIndex.value + i);
    });
    function toggleSort(key) {
        const k = String(key);
        if (sortKey.value === k) {
            sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
        }
        else {
            sortKey.value = k;
            sortOrder.value = 'asc';
        }
    }
    function handleScroll(e) {
        const target = e.target;
        scrollTop.value = target.scrollTop;
    }
    // Column resize
    let resizingCol = null;
    let resizeStartX = 0;
    let resizeStartW = 0;
    function startResize(e, colKey) {
        e.preventDefault();
        e.stopPropagation();
        resizingCol = colKey;
        resizeStartX = e.clientX;
        const th = e.target.closest('th');
        resizeStartW = th ? th.getBoundingClientRect().width : 100;
        document.addEventListener('mousemove', onResize);
        document.addEventListener('mouseup', stopResize);
    }
    function onResize(e) {
        if (!resizingCol)
            return;
        const diff = e.clientX - resizeStartX;
        const newW = Math.max(50, resizeStartW + diff);
        columnWidths[resizingCol] = `${newW}px`;
    }
    function stopResize() {
        resizingCol = null;
        document.removeEventListener('mousemove', onResize);
        document.removeEventListener('mouseup', stopResize);
    }
    function getColStyle(col) {
        const w = columnWidths[String(col.key)] || col.width;
        return w ? { width: w } : {};
    }
    onMounted(() => {
        if (props.virtualScroll && containerRef.value) {
            containerRef.value.addEventListener('scroll', handleScroll);
        }
    });
    onUnmounted(() => {
        if (containerRef.value) {
            containerRef.value.removeEventListener('scroll', handleScroll);
        }
        document.removeEventListener('mousemove', onResize);
        document.removeEventListener('mouseup', stopResize);
    });
    debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
    const __VLS_withDefaultsArg = (function (t) { return t; })({
        striped: false,
        compact: false,
        stickyHeader: false,
        virtualScroll: false,
        rowHeight: 52,
        visibleRows: 10,
        pageSize: 0,
        currentPage: 1,
    });
    const __VLS_fnComponent = (await import('vue')).defineComponent({
        emits: {},
    });
    const __VLS_ctx = {};
    let __VLS_components;
    let __VLS_directives;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "rounded-xl bg-white ring-1 ring-surface-200/80" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ref: "containerRef",
        ...{ class: (__VLS_ctx.virtualScroll ? 'overflow-auto' : 'overflow-auto') },
        ...{ style: (__VLS_ctx.virtualScroll ? { maxHeight: `${__VLS_ctx.visibleRows * __VLS_ctx.rowHeight + 44}px` } : {}) },
    });
    /** @type {typeof __VLS_ctx.containerRef} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
        ...{ class: "w-full text-sm" },
        ...{ style: (__VLS_ctx.virtualScroll ? { minWidth: '100%' } : {}) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({
        ...{ class: (['text-surface-500 text-xs uppercase tracking-wider bg-white', __VLS_ctx.stickyHeader && 'sticky top-0 z-10']) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
    for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({
            ...{ onClick: (...[$event]) => {
                    col.sortable && __VLS_ctx.toggleSort(col.key);
                } },
            key: (String(col.key)),
            ...{ class: ([
                    'text-left font-medium relative group',
                    __VLS_ctx.compact ? 'px-3 py-2.5' : 'px-4 py-3',
                    col.sortable && 'cursor-pointer hover:text-surface-700 nexa-transition select-none',
                ]) },
            ...{ style: (__VLS_ctx.getColStyle(col)) },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "flex items-center gap-1.5" },
        });
        (col.label);
        if (col.sortable && __VLS_ctx.sortKey === col.key) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
                ...{ class: "w-3.5 h-3.5" },
                ...{ class: (__VLS_ctx.sortOrder === 'desc' && 'rotate-180') },
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
                'stroke-linecap': "round",
                'stroke-linejoin': "round",
                'stroke-width': "2",
                d: "M5 15l7-7 7 7",
            });
        }
        if (col.resizable !== false) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({
                ...{ onMousedown: (...[$event]) => {
                        if (!(col.resizable !== false))
                            return;
                        __VLS_ctx.startResize($event, String(col.key));
                    } },
                ...{ class: "absolute right-0 top-0 bottom-0 w-1 cursor-col-resize opacity-0 group-hover:opacity-100 bg-surface-300 hover:bg-primary-400 nexa-transition" },
            });
        }
    }
    if (__VLS_ctx.hasFilters) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
        for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({
                key: ('filter-' + String(col.key)),
                ...{ class: (__VLS_ctx.compact ? 'px-3 py-1.5' : 'px-4 py-2') },
            });
            if (col.filterable) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
                    ...{ onInput: (...[$event]) => {
                            if (!(__VLS_ctx.hasFilters))
                                return;
                            if (!(col.filterable))
                                return;
                            __VLS_ctx.filters[String(col.key)] = $event.target.value;
                        } },
                    ...{ onClick: () => { } },
                    value: (__VLS_ctx.filters[String(col.key)] || ''),
                    type: "text",
                    ...{ class: "w-full px-2 py-1 text-xs font-normal normal-case tracking-normal rounded border border-surface-200 bg-surface-50 text-surface-700 placeholder-surface-400 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400/30 nexa-transition" },
                    placeholder: "筛选...",
                });
            }
        }
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({
        ...{ class: "divide-y divide-surface-100" },
    });
    if (__VLS_ctx.virtualScroll && __VLS_ctx.offsetY > 0) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
            ...{ style: ({ height: `${__VLS_ctx.offsetY}px` }) },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            colspan: (__VLS_ctx.columns.length),
        });
    }
    for (const [row, idx] of __VLS_getVForSourceType((__VLS_ctx.visibleData))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
            ...{ onClick: (...[$event]) => {
                    __VLS_ctx.emit('rowClick', row, __VLS_ctx.actualIndices[idx]);
                } },
            key: (__VLS_ctx.actualIndices[idx]),
            ...{ class: ([
                    'hover:bg-surface-50/50 nexa-transition cursor-pointer',
                    __VLS_ctx.striped && __VLS_ctx.actualIndices[idx] % 2 === 1 && 'bg-surface-50/30',
                ]) },
            ...{ style: (__VLS_ctx.virtualScroll ? { height: `${__VLS_ctx.rowHeight}px` } : {}) },
        });
        for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                key: (String(col.key)),
                ...{ class: ([__VLS_ctx.compact ? 'px-3 py-2.5' : 'px-4 py-3.5', 'text-surface-700']) },
            });
            var __VLS_0 = {
                value: (row[col.key]),
                row: (row),
            };
            var __VLS_1 = __VLS_tryAsConstant(`cell-${String(col.key)}`);
            (row[col.key]);
        }
    }
    if (__VLS_ctx.virtualScroll) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
            ...{ style: ({ height: `${__VLS_ctx.totalHeight - __VLS_ctx.offsetY - __VLS_ctx.visibleData.length * __VLS_ctx.rowHeight}px` }) },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            colspan: (__VLS_ctx.columns.length),
        });
    }
    if (__VLS_ctx.visibleData.length === 0) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            colspan: (__VLS_ctx.columns.length),
            ...{ class: "text-center py-8 text-surface-400" },
        });
    }
    if (__VLS_ctx.isPaginated) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "flex items-center justify-between px-4 py-3 border-t border-surface-100 text-sm text-surface-500" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
        (__VLS_ctx.sortedData.length);
        (__VLS_ctx.page);
        (__VLS_ctx.totalPages);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "flex items-center gap-1" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.isPaginated))
                        return;
                    __VLS_ctx.goToPage(1);
                } },
            ...{ class: "px-2 py-1 rounded hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed nexa-transition" },
            disabled: (__VLS_ctx.page <= 1),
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
            d: "M11 19l-7-7 7-7m8 14l-7-7 7-7",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.isPaginated))
                        return;
                    __VLS_ctx.goToPage(__VLS_ctx.page - 1);
                } },
            ...{ class: "px-2 py-1 rounded hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed nexa-transition" },
            disabled: (__VLS_ctx.page <= 1),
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
            d: "M15 19l-7-7 7 7",
        });
        for (const [p] of __VLS_getVForSourceType((__VLS_ctx.totalPages))) {
            (p);
            if (p === 1 || p === __VLS_ctx.totalPages || (p >= __VLS_ctx.page - 1 && p <= __VLS_ctx.page + 1)) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
                    ...{ onClick: (...[$event]) => {
                            if (!(__VLS_ctx.isPaginated))
                                return;
                            if (!(p === 1 || p === __VLS_ctx.totalPages || (p >= __VLS_ctx.page - 1 && p <= __VLS_ctx.page + 1)))
                                return;
                            __VLS_ctx.goToPage(p);
                        } },
                    ...{ class: ([
                            'min-w-[28px] px-2 py-1 rounded nexa-transition',
                            p === __VLS_ctx.page ? 'bg-primary-500 text-white' : 'hover:bg-surface-100',
                        ]) },
                });
                (p);
            }
            else if (p === __VLS_ctx.page - 2 || p === __VLS_ctx.page + 2) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
                    ...{ class: "px-1" },
                });
            }
        }
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.isPaginated))
                        return;
                    __VLS_ctx.goToPage(__VLS_ctx.page + 1);
                } },
            ...{ class: "px-2 py-1 rounded hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed nexa-transition" },
            disabled: (__VLS_ctx.page >= __VLS_ctx.totalPages),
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
            d: "M9 5l7 7-7 7",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.isPaginated))
                        return;
                    __VLS_ctx.goToPage(__VLS_ctx.totalPages);
                } },
            ...{ class: "px-2 py-1 rounded hover:bg-surface-100 disabled:opacity-40 disabled:cursor-not-allowed nexa-transition" },
            disabled: (__VLS_ctx.page >= __VLS_ctx.totalPages),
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
            d: "M13 5l7 7-7 7M5 5l7 7-7 7",
        });
    }
    /** @type {__VLS_StyleScopedClasses['rounded-xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['ring-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['ring-surface-200/80']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-surface-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-wider']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-left']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['relative']} */ ;
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-3.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-3.5']} */ ;
    /** @type {__VLS_StyleScopedClasses['absolute']} */ ;
    /** @type {__VLS_StyleScopedClasses['right-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['top-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['bottom-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['cursor-col-resize']} */ ;
    /** @type {__VLS_StyleScopedClasses['opacity-0']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:opacity-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-surface-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-primary-400']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-normal']} */ ;
    /** @type {__VLS_StyleScopedClasses['normal-case']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-normal']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-surface-200']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-surface-50']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-surface-700']} */ ;
    /** @type {__VLS_StyleScopedClasses['placeholder-surface-400']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:outline-none']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:border-primary-400']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:ring-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['focus:ring-primary-400/30']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['divide-y']} */ ;
    /** @type {__VLS_StyleScopedClasses['divide-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-surface-50/50']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-surface-700']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-surface-400']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-t']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-surface-500']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:opacity-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:cursor-not-allowed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:opacity-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:cursor-not-allowed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['min-w-[28px]']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:opacity-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:cursor-not-allowed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['px-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['py-1']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:bg-surface-100']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:opacity-40']} */ ;
    /** @type {__VLS_StyleScopedClasses['disabled:cursor-not-allowed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nexa-transition']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-4']} */ ;
    // @ts-ignore
    var __VLS_2 = __VLS_1, __VLS_3 = __VLS_0;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                emit: emit,
                sortKey: sortKey,
                sortOrder: sortOrder,
                containerRef: containerRef,
                page: page,
                filters: filters,
                hasFilters: hasFilters,
                sortedData: sortedData,
                isPaginated: isPaginated,
                totalPages: totalPages,
                goToPage: goToPage,
                totalHeight: totalHeight,
                offsetY: offsetY,
                visibleData: visibleData,
                actualIndices: actualIndices,
                toggleSort: toggleSort,
                startResize: startResize,
                getColStyle: getColStyle,
            };
        },
        emits: {},
        props: {},
    });
    return {};
})()) => ({})); /* PartiallyEnd: #4569/main.vue */
