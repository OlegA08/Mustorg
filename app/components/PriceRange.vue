<script setup lang="ts">
const props = defineProps<{
  min: number
  max: number
  step?: number
  modelMin: number | null
  modelMax: number | null
}>()

const emit = defineEmits<{
  (e: 'update:modelMin', value: number | null): void
  (e: 'update:modelMax', value: number | null): void
}>()

const step = computed(() => props.step ?? 1000)

const from = computed({
  get: () => props.modelMin ?? props.min,
  set: (v) => emit('update:modelMin', v === props.min ? null : v),
})

const to = computed({
  get: () => props.modelMax ?? props.max,
  set: (v) => emit('update:modelMax', v === props.max ? null : v),
})

const fromPercent = computed(
  () => ((from.value - props.min) / (props.max - props.min)) * 100
)
const toPercent = computed(
  () => ((to.value - props.min) / (props.max - props.min)) * 100
)

const onFromInput = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  from.value = Math.min(v, to.value - step.value)
}
const onToInput = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  to.value = Math.max(v, from.value + step.value)
}
</script>

<template>
  <div class="price-range">
    <div class="slider">
      <div class="track" />
      <div
        class="track-active"
        :style="{ left: fromPercent + '%', right: 100 - toPercent + '%' }"
      />
      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="from"
        @input="onFromInput"
      />
      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="to"
        @input="onToInput"
      />
    </div>
    <div class="values">
      <span>{{ from.toLocaleString('ru-RU') }} ₽</span>
      <span>{{ to.toLocaleString('ru-RU') }} ₽</span>
    </div>
  </div>
</template>

<style scoped>
.price-range {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.slider {
  position: relative;
  height: 32px;
  display: flex;
  align-items: center;
}

.track,
.track-active {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 4px;
  border-radius: 2px;
  pointer-events: none;
}

.track {
  left: 0;
  right: 0;
  background: #eee;
}

.track-active {
  background: #e63946;
}

.slider input[type='range'] {
  position: absolute;
  left: 0;
  width: 100%;
  height: 32px;
  margin: 0;
  background: none;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
}

.slider input[type='range']::-webkit-slider-thumb {
  pointer-events: auto;
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #e63946;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}

.slider input[type='range']::-moz-range-thumb {
  pointer-events: auto;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #e63946;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}

.slider input[type='range']::-moz-range-track {
  background: none;
}

.values {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #555;
}
</style>