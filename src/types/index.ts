export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "solid" | "outline" | "ghost" | "text";
export type Status = "success" | "warning" | "error" | "info";
export type Position =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

declare module "@vue/runtime-core" {
  interface GlobalComponents {
    NButton: typeof import("../components/Button/NButton.vue").default;
    NInput: typeof import("../components/Input/NInput.vue").default;
    NCard: typeof import("../components/Card/NCard.vue").default;
    NAvatar: typeof import("../components/Avatar/NAvatar.vue").default;
    NTabs: typeof import("../components/Tabs/NTabs.vue").default;
    NBreadcrumb: typeof import("../components/Breadcrumb/NBreadcrumb.vue").default;
    NToast: typeof import("../components/Toast/NToast.vue").default;
    NModal: typeof import("../components/Modal/NModal.vue").default;
    NSkeleton: typeof import("../components/Skeleton/NSkeleton.vue").default;
    NTable: typeof import("../components/Table/NTable.vue").default;
    NBadge: typeof import("../components/Badge/NBadge.vue").default;
  }
}
