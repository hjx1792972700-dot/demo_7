<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { message } from "@/utils/message";
import ArrowLeft from "~icons/ep/arrow-left";
import Clock from "~icons/ep/clock";

defineOptions({
  name: "MessageDetail"
});

const router = useRouter();
const route = useRoute();

interface MessageItem {
  id: number;
  title: string;
  type: string;
  content: string;
  status: string;
  createTime: string;
  isRead: boolean;
}

const loading = ref(false);
const messageData = ref<MessageItem | null>(null);

const allData: MessageItem[] = [
  {
    id: 1,
    title: "系统维护通知",
    type: "notice",
    content: "系统将于今晚22:00-24:00进行例行维护，请提前保存您的工作。",
    status: "unread",
    createTime: "2026-04-25 10:30:00",
    isRead: false
  },
  {
    id: 2,
    title: "安全提醒",
    type: "notice",
    content: "检测到您的账号在新设备上登录，如非本人操作请及时修改密码。",
    status: "unread",
    createTime: "2026-04-25 09:15:00",
    isRead: false
  },
  {
    id: 3,
    title: "功能更新",
    type: "notice",
    content: "新版本已上线，新增数据导出功能，欢迎体验！",
    status: "read",
    createTime: "2026-04-24 16:20:00",
    isRead: true
  },
  {
    id: 4,
    title: "小铭 评论了你",
    type: "message",
    content: "诚在于心，信在于行，诚信在于心行合一。",
    status: "unread",
    createTime: "2026-04-24 14:00:00",
    isRead: false
  },
  {
    id: 5,
    title: "李白 回复了你",
    type: "message",
    content: "长风破浪会有时，直挂云帆济沧海。",
    status: "read",
    createTime: "2026-04-23 18:45:00",
    isRead: true
  },
  {
    id: 6,
    title: "第三方紧急代码变更",
    type: "todo",
    content: "小林提交于 2024-05-10，需在 2024-05-11 前完成代码变更任务",
    status: "unread",
    createTime: "2026-04-23 11:30:00",
    isRead: false
  },
  {
    id: 7,
    title: "版本发布",
    type: "todo",
    content: "指派小铭于 2024-06-18 前完成更新并发布",
    status: "unread",
    createTime: "2026-04-22 15:00:00",
    isRead: false
  },
  {
    id: 8,
    title: "新功能开发",
    type: "todo",
    content: "开发多租户管理",
    status: "read",
    createTime: "2026-04-21 10:00:00",
    isRead: true
  },
  {
    id: 9,
    title: "任务名称",
    type: "todo",
    content: "任务需要在 2030-10-30 10:00 前启动",
    status: "read",
    createTime: "2026-04-20 09:30:00",
    isRead: true
  },
  {
    id: 10,
    title: "用户反馈处理",
    type: "notice",
    content: "收到用户关于搜索功能优化的建议，请相关人员处理。",
    status: "read",
    createTime: "2026-04-19 16:00:00",
    isRead: true
  },
  {
    id: 11,
    title: "系统性能优化",
    type: "notice",
    content: "系统已完成性能优化，响应速度提升50%。",
    status: "read",
    createTime: "2026-04-18 14:20:00",
    isRead: true
  },
  {
    id: 12,
    title: "张三 私信了你",
    type: "message",
    content: "您好，关于上次的需求文档，我有一些问题想请教。",
    status: "read",
    createTime: "2026-04-17 11:15:00",
    isRead: true
  },
  {
    id: 13,
    title: "数据备份通知",
    type: "notice",
    content: "今日数据备份已完成，备份时间：2026-04-17 03:00:00",
    status: "read",
    createTime: "2026-04-17 08:00:00",
    isRead: true
  },
  {
    id: 14,
    title: "周报提醒",
    type: "todo",
    content: "请于本周五下午6点前提交本周周报。",
    status: "unread",
    createTime: "2026-04-16 09:00:00",
    isRead: false
  },
  {
    id: 15,
    title: "会议通知",
    type: "notice",
    content: "明天上午10点在3楼会议室召开项目例会，请准时参加。",
    status: "unread",
    createTime: "2026-04-16 17:30:00",
    isRead: false
  }
];

const typeOptions = [
  { label: "通知", value: "notice" },
  { label: "消息", value: "message" },
  { label: "待办", value: "todo" }
];

const getTypeLabel = (type: string) => {
  const option = typeOptions.find(item => item.value === type);
  return option ? option.label : type;
};

const getTypeTagType = (type: string) => {
  switch (type) {
    case "notice":
      return "primary";
    case "message":
      return "success";
    case "todo":
      return "warning";
    default:
      return "info";
  }
};

const handleBack = () => {
  const query = route.query;
  router.push({
    path: "/message/list",
    query: {
      pageNum: query.pageNum || 1,
      pageSize: query.pageSize || 10,
      title: query.title || "",
      type: query.type || "",
      status: query.status || ""
    }
  });
};

onMounted(() => {
  const id = Number(route.query.id);
  if (id) {
    loading.value = true;
    setTimeout(() => {
      messageData.value = allData.find(item => item.id === id) || null;
      if (messageData.value) {
        messageData.value.isRead = true;
        messageData.value.status = "read";
      }
      loading.value = false;
    }, 300);
  } else {
    message("消息ID不存在", { type: "error" });
  }
});
</script>

<template>
  <div class="message-detail">
    <el-card shadow="never" class="mb-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <el-button type="primary" link @click="handleBack">
            <IconifyIconOffline :icon="ArrowLeft" />
            返回列表
          </el-button>
          <el-divider direction="vertical" />
          <span class="text-lg font-medium">消息详情</span>
        </div>
        <div class="flex items-center gap-2">
          <el-tag :type="getTypeTagType(messageData?.type || '')">
            {{ getTypeLabel(messageData?.type || "") }}
          </el-tag>
          <el-tag v-if="messageData?.isRead" type="success">已读</el-tag>
          <el-tag v-else type="danger">未读</el-tag>
        </div>
      </div>
    </el-card>

    <el-card v-loading="loading" shadow="never">
      <template v-if="messageData">
        <div class="detail-header">
          <h2 class="detail-title">{{ messageData.title }}</h2>
          <div class="detail-meta">
            <span class="detail-time">
              <IconifyIconOffline :icon="Clock" />
              {{ messageData.createTime }}
            </span>
          </div>
        </div>
        <el-divider />
        <div class="detail-content">
          <p class="content-text">{{ messageData.content }}</p>
        </div>
      </template>
      <el-empty v-else description="消息不存在" />
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.message-detail {
  padding: 16px;
}

.detail-header {
  margin-bottom: 16px;

  .detail-title {
    margin: 0 0 12px;
    font-size: 20px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .detail-meta {
    display: flex;
    gap: 20px;
    align-items: center;
    font-size: 14px;
    color: var(--el-text-color-secondary);

    .detail-time {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }
}

.detail-content {
  .content-text {
    margin: 0;
    font-size: 15px;
    line-height: 2;
    color: var(--el-text-color-primary);
  }
}
</style>
