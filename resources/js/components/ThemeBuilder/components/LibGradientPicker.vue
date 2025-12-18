<template>
  <div>
    <div v-if="!asPopover">
      <div class="lib-gradient-picker p-2 border rounded bg-white shadow-sm">
          <vue-gpickr v-model="gradientObj" />
      </div>
    </div>
    <a-popover v-else v-model:open="isOpen" trigger="click" placement="bottomLeft">
      <template #content>
          <div class="w-[540px] p-2">
               <vue-gpickr v-model="gradientObj" />
          </div>
      </template>
      
      <!-- Trigger slot -->
      <div class="w-full h-9 rounded-md border border-neutral-300 px-3 flex items-center gap-2 cursor-pointer bg-white hover:border-primary-500 transition-colors">
          <div class="w-6 h-6 rounded border border-gray-200" :style="previewStyle"></div>
          <span class="text-xs text-gray-500 flex-1 truncate">{{ previewText }}</span>
      </div>
    </a-popover>
  </div>
</template>

<script setup>
import { ref, watch, computed, nextTick } from 'vue';
import VueGpickr from 'vue-gpickr';

// Shim for LinearGradient since it's not exported by the package correctly
class LinearGradient {
  constructor(options = {}) {
    this.type = 'linear';
    this.angle = options.angle || 0;
    this.stops = options.stops || [];
    this.limit = options.limit;
  }
  toString() {
      const stops = this.stops.map(s => `${s[0]} ${s[1] * 100}%`).join(', ');
      return `linear-gradient(${this.angle}deg, ${stops})`;
  }
  toRaw() {
      return {
          angle: this.angle,
          stops: JSON.parse(JSON.stringify(this.stops)),
          type: this.type
      };
  }
  clone() {
      return new LinearGradient(this.toRaw());
  }
}

const props = defineProps({
  gradient: { type: Object, default: () => ({ gradient: [], gradientAngle: 90 }) },
  asPopover: { type: Boolean, default: false }
})

const emit = defineEmits(['update:gradient'])

const isOpen = ref(false)
const isSyncing = ref(false)

// Initialize with default or prop value
const gradientObj = ref(new LinearGradient({
  angle: 90,
  stops: [
    ['#ffffff', 0],
    ['#000000', 1]
  ]
}))

// Sincroniza props -> local (VueGpickr model)
watch(() => props.gradient, (val) => {
    if (val) {
        isSyncing.value = true
        let angle = 90
        if (val.gradientAngle !== undefined) angle = val.gradientAngle
        else if (val.angle !== undefined) angle = val.angle

        let gradArr = [];
        if (val.gradient && Array.isArray(val.gradient)) gradArr = val.gradient;
        else if (val.stops && Array.isArray(val.stops)) gradArr = val.stops;

        // Convert to VueGpickr format: [['color', position], ...]
        // position is 0-1
        const newStops = gradArr.map(g => {
            if (Array.isArray(g)) {
                 let pos = g[1];
                 if (pos > 1) pos = pos / 100;
                 return [g[0], pos];
            }
            let pos = g.position !== undefined ? g.position : (g.stop !== undefined ? g.stop : 0)
            // Ensure pos is 0-1 if it was 0-100 (legacy might use 0-100 or 0-1, check carefully)
            // Typically CSS gradients use %, so 0-100. gpickr uses 0-1 internally usually?
            // Checking gpickr docs/examples: stops: [['#0359b5', 0], ['#f6ce01', 1]] -> 0 to 1.
            // If my app uses 0-100, I need to divide by 100.
            if (pos > 1) pos = pos / 100;
            return [g.color, pos]
        })

        if (newStops.length > 0) {
            // Check if update is needed to avoid loops
            const currentAngle = gradientObj.value.angle;
            const currentStops = gradientObj.value.stops;
            
            let changed = false;
            if (Math.abs(currentAngle - angle) > 0.1) changed = true;
            else if (newStops.length !== currentStops.length) changed = true;
            else {
                for(let i=0; i<newStops.length; i++) {
                    if (newStops[i][0] !== currentStops[i][0] || Math.abs(newStops[i][1] - currentStops[i][1]) > 0.001) {
                        changed = true;
                        break;
                    }
                }
            }

            if (changed) {
                 gradientObj.value = new LinearGradient({
                    angle: angle,
                    stops: newStops
                 })
            }
        }
        nextTick(() => {
            isSyncing.value = false
        })
    }
}, { immediate: true, deep: true })

// Watch local model -> emit update
watch(gradientObj, (val) => {
    if (!val) return;
    if (isSyncing.value) return;
    
    // val is LinearGradient object. 
    // It has .angle (degrees) and .stops (array of [color, pos])
    const currentAngle = Math.round(val.angle);
    const currentStops = val.stops; // [['#...', 0.5], ...]

    // Prepare legacy format
    // App expects 0-100 for stops usually? 
    // Previous code: :style="linear-gradient(${angle}deg, ${color} ${stop}%)"
    // So app uses 0-100 for display probably.
    
    const formattedStops = currentStops.map(s => {
        const color = s[0];
        const pos = s[1]; 
        // Convert 0-1 back to 0-100 or keep 0-1?
        // If I received 0-100, I should probably return 0-100.
        // Let's return 0-100 to be safe with standard CSS %.
        return {
            color: color,
            position: pos * 100,
            stop: pos * 100
        }
    });

    emit('update:gradient', {
        gradientAngle: currentAngle,
        gradient: formattedStops,
        // New format compatibility
        angle: currentAngle,
        stops: formattedStops.map(s => ({ color: s.color, stop: s.stop }))
    })

}, { deep: true })

const previewStyle = computed(() => {
    const angle = gradientObj.value.angle;
    const stops = gradientObj.value.stops; // [['#...', 0], ...]
    
    // Sort stops by position
    const sorted = [...stops].sort((a, b) => a[1] - b[1]);
    
    const stopStr = sorted.map(s => `${s[0]} ${s[1] * 100}%`).join(', ');
    return {
        background: `linear-gradient(${angle}deg, ${stopStr})`
    }
})

const previewText = computed(() => {
    return `Linear ${Math.round(gradientObj.value.angle)}deg`
})
</script>

<style scoped>
/* Adjust vue-gpickr width if needed */
:deep(.gpickr) {
    width: 100% !important;
}
</style>
