import { ref, watch, onMounted, onUnmounted } from 'vue';

type UrlParamValue = string | number | boolean | string[] | Record<string, any> | null;

interface UseUrlParamsOptions {
  /**
   * Define como o valor booleano é tratado.
   * 'presence': Apenas a presença do parâmetro na URL indica true.
   * 'value': O valor do parâmetro é interpretado como booleano (ex: 'true', 'false').
   * @default 'presence'
   */
  booleanMode?: 'presence' | 'value';
  /**
   * Função para serializar objetos para a URL.
   * @default JSON.stringify
   */
  serializeObject?: (obj: Record<string, any>) => string;
  /**
   * Função para desserializar objetos da URL.
   * @default JSON.parse
   */
  deserializeObject?: (str: string) => Record<string, any>;
}

const defaultOptions: UseUrlParamsOptions = {
  booleanMode: 'presence',
  serializeObject: JSON.stringify,
  deserializeObject: JSON.parse,
};

export function useUrlParams(paramName: string, defaultValue: UrlParamValue = null, options?: UseUrlParamsOptions) {
  const mergedOptions = { ...defaultOptions, ...options };
  const param = ref<UrlParamValue>(defaultValue);

  const readUrlParam = () => {
    const url = new URL(window.location.href);
    const rawValue = url.searchParams.get(paramName);

    if (rawValue === null) {
      param.value = defaultValue;
      return;
    }

    // Determine type and parse
    if (typeof defaultValue === 'boolean') {
      if (mergedOptions.booleanMode === 'presence') {
        param.value = true;
      } else {
        param.value = rawValue === 'true';
      }
    } else if (Array.isArray(defaultValue)) {
      param.value = rawValue.split(',').map(s => {
        if (typeof defaultValue[0] === 'number') return Number(s);
        return s;
      });
    } else if (typeof defaultValue === 'object' && defaultValue !== null) {
      try {
        param.value = mergedOptions.deserializeObject!(rawValue);
      } catch {
        param.value = defaultValue;
      }
    } else if (typeof defaultValue === 'number') {
      param.value = Number(rawValue);
    } else {
      param.value = rawValue;
    }
  };

  const updateUrlParam = (newValue: UrlParamValue) => {
    const url = new URL(window.location.href);
    let serializedValue: string | null = null;

    if (newValue === null || newValue === undefined) {
      url.searchParams.delete(paramName);
    } else if (typeof newValue === 'boolean') {
      if (mergedOptions.booleanMode === 'presence') {
        if (newValue) {
          url.searchParams.set(paramName, ''); // Apenas a presença
        } else {
          url.searchParams.delete(paramName);
        }
      } else {
        url.searchParams.set(paramName, String(newValue));
      }
    } else if (Array.isArray(newValue)) {
      serializedValue = newValue.join(',');
      url.searchParams.set(paramName, serializedValue);
    } else if (typeof newValue === 'object') {
      serializedValue = mergedOptions.serializeObject!(newValue);
      url.searchParams.set(paramName, serializedValue);
    } else {
      serializedValue = String(newValue);
      url.searchParams.set(paramName, serializedValue);
    }

    window.history.replaceState({}, '', url.toString());
  };

  // Initial read on mount
  onMounted(() => {
    readUrlParam();
  });

  // Watch for changes in the ref and update URL
  watch(param, (newValue) => {
    updateUrlParam(newValue);
  }, { deep: true });

  // Handle browser navigation (back/forward)
  const handlePopState = () => {
    readUrlParam();
  };

  onMounted(() => {
    window.addEventListener('popstate', handlePopState);
  });

  onUnmounted(() => {
    window.removeEventListener('popstate', handlePopState);
  });

  return param;
}
