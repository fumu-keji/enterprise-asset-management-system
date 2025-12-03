import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "employeePortal" },
    children: [
      {
        path: "employeePortal",
        name: "employeePortal",
        meta: { activeMenuIndex: "employeePortal"},
        component: () => import("@/views/business/employeePortal/employeePortal.vue"),
      },
      {
        path: "adminPortal",
        name: "adminPortal",
        meta: { activeMenuIndex: "adminPortal"},
        component: () => import("@/views/business/adminPortal/adminPortal.vue"),
      },
      {
        path: "leaderPortal",
        name: "leaderPortal",
        meta: { activeMenuIndex: "leaderPortal"},
        component: () => import("@/views/business/leaderPortal/leaderPortal.vue"),
      },
      {
        path: "assetIncome",
        name: "assetIncome",
        meta: { activeMenuIndex: "assetIncome"},
        component: () => import("@/views/business/assetIncome/assetIncome.vue"),
      },
      {
        path: "assetExpense",
        name: "assetExpense",
        meta: { activeMenuIndex: "assetExpense"},
        component: () => import("@/views/business/assetExpense/assetExpense.vue"),
      },
      {
        path: "assetManagement",
        name: "assetManagement",
        meta: { activeMenuIndex: "assetManagement"},
        component: () => import("@/views/business/assetManagement/assetManagement.vue"),
      },
      {
        path: "assetInventory",
        name: "assetInventory",
        meta: { activeMenuIndex: "assetInventory"},
        component: () => import("@/views/business/assetInventory/assetInventory.vue"),
      },
      {
        path: "assetBudget",
        name: "assetBudget",
        meta: { activeMenuIndex: "assetBudget"},
        component: () => import("@/views/business/assetBudget/assetBudget.vue"),
      },
      {
        path: "assetReport",
        name: "assetReport",
        meta: { activeMenuIndex: "assetReport"},
        component: () => import("@/views/business/assetReport/assetReport.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
