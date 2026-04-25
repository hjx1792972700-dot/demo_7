<script setup lang="ts">
import { ref, reactive, computed, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { ElMessageBox } from "element-plus";
import { message } from "@/utils/message";
import Search from "~icons/ep/search";
import Refresh from "~icons/ep/refresh";

defineOptions({
  name: "MessageList"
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
const total = ref(0);
const tableData = ref<MessageItem[]>([]);

const searchForm = reactive({
  title: "",
  type: "",
  status: ""
});

const pagination = reactive({
  pageNum: 1,
  pageSize: 10
});

const typeOptions = [
  { label: "通知", value: "notice" },
  { label: "消息", value: "message" },
  { label: "待办", value: "todo" }
];

const statusOptions = [
  { label: "未读", value: "unread" },
  { label: "已读", value: "read" }
];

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

const filteredData = computed(() => {
  return allData.filter(item => {
    if (searchForm.title && !item.title.includes(searchForm.title))
      return false;
    if (searchForm.type && item.type !== searchForm.type) return false;
    if (searchForm.status && item.status !== searchForm.status) return false;
    return true;
  });
});

const getPageData = () => {
  const start = (pagination.pageNum - 1) * pagination.pageSize;
  const end = start + pagination.pageSize;
  return filteredData.value.slice(start, end);
};

const loadData = () => {
  loading.value = true;
  setTimeout(() => {
    total.value = filteredData.value.length;
    tableData.value = getPageData();
    loading.value = false;
  }, 300);
};

const handleSearch = () => {
  pagination.pageNum = 1;
  loadData();
};

const handleReset = () => {
  searchForm.title = "";
  searchForm.type = "";
  searchForm.status = "";
  pagination.pageNum = 1;
  loadData();
};

const handleSizeChange = (size: number) => {
  pagination.pageSize = size;
  loadData();
};

const handleCurrentChange = (page: number) => {
  pagination.pageNum = page;
  loadData();
};

const handleView = (row: MessageItem) => {
  router.push({
    path: "/message/detail",
    query: {
      id: row.id,
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize,
      title: searchForm.title || "",
      type: searchForm.type || "",
      status: searchForm.status || ""
    }
  });
};

const handleDelete = async (row: MessageItem) => {
  try {
    await ElMessageBox.confirm("确定要删除这条消息吗？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    });
    const index = allData.findIndex(item => item.id === row.id);
    if (index > -1) {
      allData.splice(index, 1);
      message("删除成功", { type: "success" });
      loadData();
    }
  } catch {
    // 取消删除
  }
};

const getTypeLabel = (type: string) => {
  const option = typeOptions.find(item => item.value === type);
  return option ? option.label : type;
};

const getStatusTag = (status: string) => {
  if (status === "unread") {
    return { type: "danger", text: "未读" };
  }
  return { type: "success", text: "已读" };
};

watch(
  () => [searchForm.title, searchForm.type, searchForm.status],
  () => {
    pagination.pageNum = 1;
  },
  { deep: true }
);

loadData();
</script>

<template>
  <div class="message-list">
    <el-card shadow="never">
      <template #header>
        <span>搜索条件</span>
      </template>
      <el-form :model="searchForm" inline>
        <el-form-item label="标题">
          <el-input
            v-model="searchForm.title"
            placeholder="请输入标题"
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="类型">
          <el-select
            v-model="searchForm.type"
            placeholder="请选择类型"
            clearable
            style="width: 150px"
          >
            <el-option
              v-for="item in typeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择状态"
            clearable
            style="width: 150px"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <IconifyIconOffline :icon="Search" />
            搜索
          </el-button>
          <el-button @click="handleReset">
            <IconifyIconOffline :icon="Refresh" />
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt-4">
      <template #header>
        <div class="flex justify-between items-center">
          <span>消息列表</span>
          <el-button type="primary" link @click="loadData">
            <IconifyIconOffline :icon="Refresh" />
            刷新
          </el-button>
        </div>
      </template>

      <el-table v-loading="loading" :data="tableData" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column
          prop="title"
          label="标题"
          min-width="200"
          show-overflow-tooltip
        >
          <template #default="{ row }">
            <span class="flex items-center gap-2">
              <el-badge v-if="!row.isRead" is-dot />
              <span>{{ row.title }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag
              :type="
                row.type === 'notice'
                  ? 'primary'
                  : row.type === 'message'
                    ? 'success'
                    : 'warning'
              "
            >
              {{ getTypeLabel(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status).type">
              {{ getStatusTag(row.status).text }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="创建时间"
          width="180"
          align="center"
        />
        <el-table-column label="操作" width="180" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">
              查看
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="flex justify-end mt-4">
        <el-pagination
          v-model:current-page="pagination.pageNum"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.message-list {
  padding: 16px;
}
</style>
