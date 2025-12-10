<template>
  <a-form layout="vertical">
    <a-tabs v-model:activeKey="screenForm.activeTheme" type="editable-card" class="w-full" @edit="onEdit">
      <a-tab-pane v-for="(config, key) in configs" :key="key" :tab="`Tema ${config?.theme?.name ||''}`" :closable="key !== 'light'" class="grid grid-cols-3 sm:grid-cols-3 gap-4">
        <ThemeBuilderMainForm v-model:configs="configs" v-model:active-theme="screenForm.activeTheme" />
        <Card class="rounded-sm col-span-2">
          <ThemeBuilderTests v-model:screenForm="screenForm" v-model:configs="configs" />
        </Card>
        <Card class="rounded-sm col-span-1">
          <ThemeBuilderJson v-model:screenForm="screenForm" :json="configs" />
        </Card>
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
      description: 'Tema padrão claro',
      status: 1,
      color: {
        background: '#FAFAFA',
        primary: '#0069A9',
        secondary: '#DBE9FE',
        bright: '#0036e6'
      },
      colorPalette: {
        green: {
          color: '#16a34a',
          appearance: {
            default: {
              normal: {
                bg: { color: '#FAFAFA', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                bgGradient: [
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
                ],
                gradientAngle: 0,
                text: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                border: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
              },
              hover: {},
              active: {},
              header: {},
              headerIcon: {},
              body: {},
              footer: {}
            },
            soft: {
              normal: {},
              hover: {},
              active: {}
            },
            solid: {
              normal: {},
              hover: {},
              active: {}
            },
            ooutline: {
              normal: {},
              hover: {},
              active: {}
            },
            ghost: {
              normal: {},
              hover: {},
              active: {}
            }
          }
        }
      }
    }
  },
  dark: {
    theme: {
      name: 'Escuro',
      description: 'Tema escuro',
      status: 1,
      color: {
        background: '#FAFAFA',
        primary: '#0069A9',
        secondary: '#DBE9FE',
        bright: '#0036e6'
      },
      colorPalette: {
        green: {
          color: '#16a34a',
          appearance: {
            default: {
              normal: {
                bg: { color: '#FAFAFA', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                bgGradient: [
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
                ],
                gradientAngle: 0,
                text: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                border: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
              },
              hover: {},
              active: {},
              header: {},
              headerIcon: {},
              body: {},
              footer: {}
            },
            soft: {
              normal: {},
              hover: {},
              active: {}
            },
            solid: {
              normal: {},
              hover: {},
              active: {}
            },
            ooutline: {
              normal: {},
              hover: {},
              active: {}
            },
            ghost: {
              normal: {},
              hover: {},
              active: {}
            }
          }
        }
      }
    }
  },
  highContrast: {
    theme: {
      name: 'Alto Constraste',
      description: 'Tema Alto Constraste',
      status: 1,
      color: {
        background: '#FAFAFA',
        primary: '#0069A9',
        secondary: '#DBE9FE',
        bright: '#0036e6'
      },
      colorPalette: {
        green: {
          color: '#16a34a',
          appearance: {
            default: {
              normal: {
                bg: { color: '#FAFAFA', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                bgGradient: [
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                  { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
                ],
                gradientAngle: 0,
                text: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 },
                border: { color: '#16a34a', darken: 0, lighten: 0, saturate: 0, desaturate: 0 }
              },
              hover: {},
              active: {},
              header: {},
              headerIcon: {},
              body: {},
              footer: {}
            },
            soft: {
              normal: {},
              hover: {},
              active: {}
            },
            solid: {
              normal: {},
              hover: {},
              active: {}
            },
            ooutline: {
              normal: {},
              hover: {},
              active: {}
            },
            ghost: {
              normal: {},
              hover: {},
              active: {}
            }
          }
        }
      }
    }
  }
})


onMounted(() => {
  const storedConfigs = localStorage.getItem('themeBuilder_configs');
  const initialConfigs = configs.value;

  if (storedConfigs) {
    const parsedStoredConfigs = JSON.parse(storedConfigs);
    configs.value = { ...initialConfigs, ...parsedStoredConfigs };
  }

  const storedScreenForm = localStorage.getItem('themeBuilder_screenForm');
  if (storedScreenForm) {
    screenForm.value = JSON.parse(storedScreenForm);
  }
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
  const themeToClone = configs.value[screenForm.activeTheme.value] || configs.value.light;
  configs.value[newKey] = JSON.parse(JSON.stringify(themeToClone));
  configs.value[newKey].theme.name = `Novo Tema ${newTabIndex}`;
  configs.value[newKey].theme.description = `Cópia de ${themeToClone.theme.name}`;
  screenForm.activeTheme.value = newKey;
}

const remove = (targetKey) => {
  if (targetKey === 'light') {
    return;
  }

  const keys = Object.keys(configs.value);
  const removeIndex = keys.indexOf(targetKey);

  if (screenForm.activeTheme.value === targetKey) {
    screenForm.activeTheme.value = keys[removeIndex - 1] || keys[removeIndex + 1];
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

</script>
