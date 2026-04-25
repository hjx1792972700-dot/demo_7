const Layout = () => import("@/layout/index.vue");

export default {
  path: "/message",
  name: "Message",
  component: Layout,
  redirect: "/message/list",
  meta: {
    icon: "ep/message",
    title: "消息管理",
    rank: 1
  },
  children: [
    {
      path: "/message/list",
      name: "MessageList",
      component: () => import("@/views/message/list.vue"),
      meta: {
        title: "消息列表"
      }
    },
    {
      path: "/message/detail",
      name: "MessageDetail",
      component: () => import("@/views/message/detail.vue"),
      meta: {
        title: "消息详情",
        showLink: false
      }
    }
  ]
} satisfies RouteConfigsTable;
