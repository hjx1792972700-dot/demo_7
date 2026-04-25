<script setup lang="ts">
import { ref, computed } from "vue";
import { noticesData, TabItem } from "./data";
import NoticeList from "./components/NoticeList.vue";
import BellIcon from "~icons/ep/bell";
import ArrowRight from "~icons/ep/arrow-right";

const visible = ref(false);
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
  visible.value = false;
};
</script>

<template>
  <el-popover
    v-model:visible="visible"
    placement="bottom-end"
    :width="330"
    trigger="click"
    :hide-after="0"
    popper-class="notice-popper"
  >
    <template #reference>
      <span
        :class="[
          'dropdown-badge',
          'navbar-bg-hover',
          'select-none',
          unreadTotal !== 0 && 'mr-[10px]'
        ]"
      >
        <el-badge :value="unreadTotal" :max="99" :hidden="unreadTotal === 0">
          <span class="header-notice-icon">
            <IconifyIconOffline :icon="BellIcon" />
          </span>
        </el-badge>
      </span>
    </template>

    <div class="notice-content">
      <el-tabs
        v-model="activeKey"
        stretch
        class="notice-tabs"
      >
        <el-empty
          v-if="notices.length === 0"
          description="暂无消息"
          :image-size="60"
          class="notice-empty"
        />
        <template v-else>
          <el-tab-pane
            v-for="item in notices"
            :key="item.key"
            :name="`${item.key}`"
          >
            <template #label>
              <span class="tab-label">
                {{ item.name }}
                <el-badge
                  v-if="getUnreadCount(item) > 0"
                  :value="getUnreadCount(item)"
                  :max="99"
                  class="tab-badge"
                />
              </span>
            </template>
            <div class="tab-content-wrapper">
              <el-scrollbar max-height="330px">
                <div class="notice-list-container">
                  <NoticeList :list="item.list" :emptyText="item.emptyText" />
                </div>
              </el-scrollbar>
            </div>
          </el-tab-pane>
        </template>
      </el-tabs>
      <div class="notice-footer" @click="handleViewAll">
        <span>查看全部</span>
        <IconifyIconOffline :icon="ArrowRight" class="arrow-right-icon" />
      </div>
    </div>
  </el-popover>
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

.notice-content {
  padding: 0;
  margin: -12px -16px;
}

.notice-empty {
  padding: 20px;
}

.notice-tabs {
  :deep(.el-tabs__header) {
    margin: 0;
    padding: 0 12px;
  }

  :deep(.el-tabs__nav-wrap)::after {
    height: 1px;
  }

  :deep(.el-tabs__item) {
    height: 48px;
    line-height: 48px;
    padding: 0 16px;
  }

  .tab-label {
    display: inline-flex;
    align-items: center;
    gap: 4px;

    .tab-badge {
      :deep(.el-badge__content) {
        transform: scale(0.8) translateX(50%);
      }
    }
  }

  .tab-content-wrapper {
    min-height: 350px;
    height: 350px;
    overflow: hidden;
  }
}

.notice-list-container {
  padding: 15px 24px 0;
}

.notice-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  border-top: 1px solid var(--el-border-color-light);
  cursor: pointer;
  transition: color 0.3s;
  margin: 0 -16px -12px;

  &:hover {
    color: var(--el-color-primary);
  }

  .arrow-right-icon {
    margin-left: 4px;
    font-size: 12px;
  }
}
</style>

<style lang="scss">
.notice-popper {
  padding: 12px 16px;
}
</style>
