<template>
  <component
    :is="to ? 'router-link' : 'div'"
    :to="to"
    class="neo-card-sm p-5 flex items-start justify-between gap-4 no-underline"
    :class="to ? 'neo-interactive cursor-pointer' : ''"
  >
    <div class="flex flex-col justify-between min-w-0">
      <h4 class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#524E46] truncate">
        {{ title }}
      </h4>
      <p class="font-mono text-3xl font-bold text-[#141414] tabular-nums mt-2 leading-none">
        {{ value }}
      </p>
      <p v-if="subtitle" class="text-xs text-[#787268] font-medium mt-2 truncate">
        {{ subtitle }}
      </p>
    </div>

    <div
      class="shrink-0 h-11 w-11 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center shadow-[2px_2px_0px_#141414]"
      :class="colorBoxClass"
    >
      <slot name="icon">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </slot>
    </div>
  </component>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: 'indigo'
  },
  to: {
    type: String,
    default: null
  }
});

const colorBoxClass = computed(() => {
  const colors = {
    indigo: 'bg-[#F4C430] text-[#141414]',
    green: 'bg-[#D8F3DC] text-[#1B4332]',
    blue: 'bg-[#DBEAFE] text-[#1E3A8A]',
    purple: 'bg-[#EDE9FE] text-[#4C1D95]',
    orange: 'bg-[#FFF5CF] text-[#141414]',
    pink: 'bg-[#FFE5DC] text-[#9B2226]',
    red: 'bg-[#FFE5DC] text-[#9B2226]',
    gray: 'bg-[#EFEAD9] text-[#141414]'
  };
  return colors[props.color] || colors.indigo;
});
</script>
