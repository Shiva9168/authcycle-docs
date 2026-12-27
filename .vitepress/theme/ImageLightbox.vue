<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const activeSrc = ref<string | null>(null);
const activeAlt = ref("");

function close() {
  activeSrc.value = null;
  activeAlt.value = "";
}

function onDocClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null;
  if (!target || target.tagName !== "IMG") {
    return;
  }
  if (!target.closest(".vp-doc")) {
    return;
  }
  const img = target as HTMLImageElement;
  if (!img.currentSrc && !img.src) {
    return;
  }
  activeSrc.value = img.currentSrc || img.src;
  activeAlt.value = img.alt || "Screenshot preview";
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && activeSrc.value) {
    close();
  }
}

onMounted(() => {
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox-fade">
      <div
        v-if="activeSrc"
        class="img-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="activeAlt"
        @click.self="close"
      >
        <button
          type="button"
          class="img-lightbox-close"
          aria-label="Close image preview"
          @click="close"
        >
          &times;
        </button>
        <img :src="activeSrc" :alt="activeAlt" class="img-lightbox-img" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.img-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.84);
  cursor: zoom-out;
}

.img-lightbox-img {
  max-width: 92vw;
  max-height: 90svh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: #0a0a0a;
  cursor: default;
}

.img-lightbox-close {
  position: fixed;
  top: 16px;
  right: 20px;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(20, 20, 20, 0.9);
  color: #ededed;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}

.img-lightbox-close:hover {
  background: rgba(45, 45, 45, 0.95);
}

.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 120ms ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}
</style>
