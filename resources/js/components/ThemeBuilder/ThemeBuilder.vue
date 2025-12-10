<template>
  <a-form layout="vertical">
    <a-tabs :activeKey="screenForm.activeTheme" type="editable-card" class="w-full" @edit="onEdit">
      <a-tab-pane 
        v-for="(config, key) in configs" :key="key" :tab="`Tema ${config?.theme?.name ||''}`" 
        :closable="key !== 'light'" class="grid grid-cols-3 sm:grid-cols-3 gap-4"
      >

        <ThemeBuilderMainForm v-model:configs="configs" v-model:activeTheme="screenForm.activeTheme" @reset="handleReset" />

        <Card class="rounded-sm col-span-2"><ThemeBuilderTests v-model:screenForm="screenForm" v-model:configs="configs" /></Card>

        <Card class="rounded-sm col-span-1"><ThemeBuilderJson v-model:screenForm="screenForm" :json="configs" /></Card>

      </a-tab-pane>
    </a-tabs>
  </a-form>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import ThemeBuilderJson from '@components/ThemeBuilder/ThemeBuilderJson.vue'
import ThemeBuilderMainForm from '@components/ThemeBuilder/components/ThemeBuilderMainForm.vue'
import ThemeBuilderTests from '@components/ThemeBuilder/components/ThemeBuilderTests.vue'
import { ref, watch, onMounted } from 'vue'

const screenForm = ref({
  activeJson: 'partial',
  activeTheme: 'light'
})

const configs = ref({
  light: {
    theme: {
      name: 'Claro',
      description: 'Tema claro'
    },
    colors: {
      default: {
        bg: '#f5f5f5',
        text: '#333333',
      }
    }
  },
  dark: {
    theme: {
      name: 'Escuro',
      description: 'Tema escuro'
    },
    colors: {
      default: {
        bg: '#333333',
        text: '#f5f5f5',
      }
    }
  },
})

// initialize configs with defaults immediately to avoid undefined during first render
configs.value = JSON.parse(JSON.stringify(configs.value))

onMounted(() => {
  const storedConfigs = localStorage.getItem('themeBuilder_configs');
  const baseDefaults = JSON.parse(JSON.stringify(configs.value));
  if (storedConfigs) {
    try {
      const parsedStoredConfigs = JSON.parse(storedConfigs);
      configs.value = { ...baseDefaults, ...parsedStoredConfigs };
    } catch {
      configs.value = baseDefaults;
    }
  } else {
    configs.value = baseDefaults;
  }

  const storedScreenForm = localStorage.getItem('themeBuilder_screenForm');
  if (storedScreenForm) {
    try { screenForm.value = JSON.parse(storedScreenForm) } catch {}
  }
  if (!configs.value[screenForm.value.activeTheme]) screenForm.value.activeTheme = 'light'
})

watch(
  configs,
  (newVal) => {
    localStorage.setItem('themeBuilder_configs', JSON.stringify(newVal))
  },
  { deep: true }
)

watch(
  screenForm,
  (newVal) => {
    localStorage.setItem('themeBuilder_screenForm', JSON.stringify(newVal))
  },
  { deep: true }
)

let newTabIndex = 0;

const add = () => {
  newTabIndex++;
  const newKey = `newTheme${newTabIndex}`;
  const themeToClone = configs.value[screenForm.value.activeTheme] || configs.value.light;
  configs.value[newKey] = JSON.parse(JSON.stringify(themeToClone));
  configs.value[newKey].theme.name = `Novo Tema ${newTabIndex}`;
  configs.value[newKey].theme.description = `Cópia de ${themeToClone.theme.name}`;
  screenForm.value.activeTheme = newKey;
}

const remove = (targetKey) => {
  if (targetKey === 'light') {
    return;
  }

  const keys = Object.keys(configs.value);
  const removeIndex = keys.indexOf(targetKey);

  if (screenForm.value.activeTheme === targetKey) {
    screenForm.value.activeTheme = keys[removeIndex - 1] || keys[removeIndex + 1];
  }

  delete configs.value[targetKey];
}

const onEdit = (targetKeyOrMouseEvent, action) => {
  if (action === 'add') {
    add();
  } else {
    remove(targetKeyOrMouseEvent);
  }
}

const handleReset = () => {
  try {
    localStorage.removeItem('themeBuilder_configs')
    localStorage.removeItem('themeBuilder_screenForm')
  } catch {}
  const baseDefaults = {
    light: {
      theme: {
        name: 'Claro',
        description: 'Tema claro'
      },
      colors: {
        default: {
          bg: '#f5f5f5',
          text: '#333333'
        }
      }
    },
    dark: {
      theme: {
        name: 'Escuro',
        description: 'Tema escuro'
      },
      colors: {
        default: {
          bg: '#333333',
          text: '#f5f5f5'
        }
      }
    }
  }
  configs.value = JSON.parse(JSON.stringify(baseDefaults))
  screenForm.value = { activeJson: 'partial', activeTheme: 'light' }
}

</script>
