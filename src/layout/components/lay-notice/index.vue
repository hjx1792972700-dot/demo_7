<script setup lang="ts">
import { ref, computed } from "vue";
import { noticesData, TabItem } from "./data";
import NoticeList from "./components/NoticeList.vue";
import BellIcon from "~icons/ep/bell";
import ArrowRight from "~icons/ep/arrow-right-bold";

const notices = ref(noticesData);
const activeKey = ref(noticesData[0]?.key);

const unreadTotal = computed(() => {
  let count = 0;
  notices.value.forEach(tab => {
    tab.list.forEach(item => {
      if (!item.isRead) count++;
    });
  });
  return count;
});

const getUnreadCount = (tab: TabItem) => {
  return tab.list.filter(item => !item.isRead).length;
};

const handleViewAll = () => {
  console.log("查看全部消息");
};
</script>

<template>
  <el-dropdown trigger="click" placement="bottom-end">
    <span
      :class="[
        'dropdown-badge',
        'navbar-bg-hover',
        'select-none',
        unreadTotal !== 0 && 'mr-[10px]'
      ]"
    >
      <el-badge :value="unreadTotal === 0 ? '' : unreadTotal" :max="99" is-dot>
        <span class="header-notice-icon">
          <IconifyIconOffline :icon="BellIcon" />
        </span>
      </el-badge>
    </span>
    <template #dropdown>
      <el-dropdown-menu class="notice-dropdown-menu">
        <el-tabs
          v-model="activeKey"
          :stretch="true"
          class="dropdown-tabs"
          :style="{ width: notices.length === 0 ? '200px' : '330px' }"
        >
          <el-empty
            v-if="notices.length === 0"
            description="暂无消息"
            :image-size="60"
          />
          <span v-else>
            <template v-for="item in notices" :key="item.key">
              <el-tab-pane :name="`${item.key}`">
                <template #label>
                  <span class="tab-label">
                    {{ item.name }}
                    <span
                      v-if="getUnreadCount(item) > 0"
                      class="tab-unread-dot"
                    >
                      {{ getUnreadCount(item) }}
                    </span>
                  </span>
                </template>
                <el-scrollbar max-height="330px">
                  <div class="noticeList-container">
                    <NoticeList :list="item.list" :emptyText="item.emptyText" />
                  </div>
                </el-scrollbar>
              </el-tab-pane>
            </template>
          </span>
        </el-tabs>
        <div class="notice-footer" @click="handleViewAll">
          <span>查看全部</span>
          <IconifyIconOffline :icon="ArrowRight" class="arrow-right-icon" />
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.dropdown-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 48px;
  cursor: pointer;

  .header-notice-icon {
    font-size: 18px;
  }
}

.notice-dropdown-menu {
  padding: 0;
}

.dropdown-tabs {
  .noticeList-container {
    padding: 15px 24px 0;
  }

  :deep(.el-tabs__header) {
    margin: 0;
  }

  :deep(.el-tabs__nav-wrap)::after {
    height: 1px;
  }

  :deep(.el-tabs__nav-wrap) {
    padding: 0 36px;
  }

  :deep(.el-tabs__item) {
    height: 48px;
    line-height: 48px;
  }

  .tab-label {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 4px;

    .tab-unread-dot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      font-size: 11px;
      color: #fff;
      background-color: #f56c6c;
      border-radius: 8px;
    }
  }
}

.notice-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  font-size: 14px;
  color: #606266;
  border-top: 1px solid #e4e7ed;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #409eff;
  }

  .arrow-right-icon {
    margin-left: 4px;
    font-size: 12px;
  }
}
</style>
