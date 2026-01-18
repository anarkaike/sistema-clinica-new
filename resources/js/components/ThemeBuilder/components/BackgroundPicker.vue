<template>
  <a-popover trigger="click" placement="bottomLeft" overlayClassName="bg-picker-popover" v-model:visible="isOpen">
    <template #content>
      <div class="bg-picker flex gap-4 w-[700px] h-[450px]">
        <!-- Sidebar (Layers List) -->
        <div class="flex flex-col gap-2 w-56 border-r border-gray-100 pr-2 shrink-0 h-full">
            <div class="flex items-center justify-between px-0 mb-2 pt-1 border-b border-gray-300">
                <span class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Camadas
                </span>
                
                <a-popover trigger="click" placement="bottomLeft">
                    <template #content>
                        <div class="flex flex-col w-32 py-1">
                            <button @click="addLayer('image')" class="text-left px-3 py-2 hover:bg-gray-50 text-xs text-gray-700 flex items-center gap-2 transition-colors">
                                <Icon name="Image" class="w-3 h-3 text-blue-500" /> Imagem
                            </button>
                            <button @click="addLayer('solid')" class="text-left px-3 py-2 hover:bg-gray-50 text-xs text-gray-700 flex items-center gap-2 transition-colors">
                                <Icon name="Droplet" class="w-3 h-3 text-pink-500" /> {{$t('Commons.button.cor_solida')}}
                            </button>
                            <button @click="addLayer('gradient')" class="text-left px-3 py-2 hover:bg-gray-50 text-xs text-gray-700 flex items-center gap-2 transition-colors">
                                <Icon name="Layout" class="w-3 h-3 text-purple-500" /> {{$t('Commons.button.gradiente')}}
                            </button>
                        </div>
                    </template>
                    <button @click="pasteLayer" class="p-1.5 hover:bg-primary-50 rounded text-primary-600 transition-colors ml-1" title="Colar Camada (Nova)">
                        <Icon name="Clipboard" class="w-4 h-4" />
                    </button>
                    <button class="p-1.5 hover:bg-primary-50 rounded text-primary-600 transition-colors" title="Adicionar Camada">
                        <Icon name="Plus" class="w-4 h-4" />
                    </button>
                </a-popover>
            </div>

            <div class="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
                <!-- Result Item -->
                <div 
                    @click="activeLayerId = 'result'"
                    :class="['group flex items-center gap-2 px-2 py-2 text-xs rounded border transition-all cursor-pointer relative', 
                        activeLayerId === 'result' 
                            ? 'bg-primary-50 border-primary-200 text-primary-700 shadow-sm' 
                            : 'bg-white border-gray-100 text-gray-600 hover:border-gray-300 hover:bg-gray-50']"
                >
                    <div class="w-8 h-8 rounded border border-gray-200 shadow-sm shrink-0 bg-cover bg-center overflow-hidden relative bg-checkerboard" 
                         :style="previewStyle">
                    </div>
                    <div class="flex-1 min-w-0 flex flex-col">
                        <span class="font-bold truncate capitalize flex items-center gap-1">
                            {{$t('Commons.text.resultado')}}
                        </span>
                        <span class="text-[10px] opacity-75 truncate flex items-center gap-1">
                            {{ layers.filter(l => l.visible).length }} camada(s) visível(is)
                        </span>
                    </div>
                </div>
                
                <div class="h-px bg-gray-100 my-1 mx-2"></div>

                <div v-if="layers.length === 0" class="flex flex-col items-center justify-center h-32 text-gray-400 text-xs px-4 text-center border-2 border-dashed border-gray-100 rounded-lg mx-2">
                    <Icon name="Layers" class="w-6 h-6 mb-2 opacity-50" />
                    <span>{{$t('Commons.text.nenhuma_camada')}}</span>
                </div>

                <div v-for="(layer, index) in layers" :key="layer.id"
                    draggable="true"
                    @dragstart="onDragStart($event, index)"
                    @dragover.prevent
                    @dragenter.prevent
                    @drop="onDrop($event, index)"
                    @click="activeLayerId = layer.id"
                    :class="['group flex items-center gap-2 px-2 py-2 text-xs rounded border transition-all cursor-pointer relative', 
                        activeLayerId === layer.id 
                            ? 'bg-primary-50 border-primary-200 text-primary-700 shadow-sm' 
                            : 'bg-white border-gray-100 text-gray-600 hover:border-gray-300 hover:bg-gray-50',
                        !layer.visible ? 'opacity-50' : '']"
                >
                    <!-- Drag Handle -->
                    <div class="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 px-0.5 flex items-center justify-center" title="Arrastar para ordenar">
                        <Icon name="GripVertical" class="w-3 h-3" />
                    </div>

                    <!-- Layer Icon/Preview -->
                    <div class="w-8 h-8 rounded border border-gray-200 shadow-sm shrink-0 bg-cover bg-center overflow-hidden relative bg-checkerboard" 
                         :style="getLayerPreviewStyle(layer)">
                         <div v-if="layer.type === 'image' && !layer.data.url" class="absolute inset-0 flex items-center justify-center bg-gray-50">
                             <Icon name="Image" class="w-3 h-3 text-gray-300" />
                         </div>
                    </div>

                    <!-- Layer Name & Info -->
                    <div class="flex-1 min-w-0 flex flex-col justify-center relative h-9">
                        <span class="font-medium truncate capitalize flex items-center gap-1 text-xs leading-4">
                            {{ getLayerName(layer) }}
                            <span v-if="!layer.visible" class="text-gray-400 ml-1">
                                <Icon name="EyeOff" class="w-3 h-3" />
                            </span>
                        </span>
                        
                        <!-- Details (Hidden on Hover) -->
                        <span class="text-[10px] opacity-75 truncate flex items-center gap-1 leading-4 transition-opacity duration-200 group-hover:opacity-0">
                            {{ layer.opacity }}% 
                            <span class="w-0.5 h-0.5 rounded-full bg-current"></span> 
                            {{ getBlendModeLabel(layer.blendMode) }}
                        </span>

                        <!-- Actions (Visible on Hover - Replaces Details) -->
                        <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-0 left-0 right-0 bg-white">
                             <!-- Duplicate -->
                             <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('Commons.text.duplicar_camada')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.cria_uma_copia_exata')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.camada_e_a_insere')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="duplicateLayer(index)" 
                                    class="text-gray-400 hover:text-primary-600 transition-colors"
                                >
                                    <Icon name="Copy" class="w-3 h-3" />
                                </button>
                             </a-tooltip>

                             <!-- Copy Style -->
                             <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('Commons.text.copiar_estilo')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.copia_as_configuracoes_desta')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.para_a_area_de')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="copyLayer(layer)" 
                                    class="text-gray-400 hover:text-primary-600 transition-colors"
                                >
                                    <Icon name="ClipboardCopy" class="w-3 h-3" />
                                </button>
                             </a-tooltip>

                             <!-- Paste Style -->
                             <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('Commons.text.colar_estilo')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.aplica_o_estilo_copiado')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.camada_substituindo_configuracoes')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="pasteLayerStyle(layer)" 
                                    class="text-gray-400 hover:text-primary-600 transition-colors"
                                >
                                    <Icon name="Clipboard" class="w-3 h-3" />
                                </button>
                             </a-tooltip>
                             
                             <div class="w-px h-3 bg-gray-200"></div>

                             <!-- Move Up -->
                             <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('ThemeBuilder.Components.BackgroundPicker.text.mover_para_cima')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.move_esta_camada_para')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.superior_alterando_a_renderizacao')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="moveLayer(index, -1)" 
                                    :disabled="index === 0"
                                    class="text-gray-400 hover:text-primary-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                                >
                                    <Icon name="ArrowUp" class="w-3 h-3" />
                                </button>
                             </a-tooltip>

                            <!-- Move Down -->
                            <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('ThemeBuilder.Components.BackgroundPicker.text.mover_para_baixo')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.move_esta_camada_para')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.inferior_alterando_a_renderizacao')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="moveLayer(index, 1)" 
                                    :disabled="index === layers.length - 1"
                                    class="text-gray-400 hover:text-primary-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                                >
                                    <Icon name="ArrowDown" class="w-3 h-3" />
                                </button>
                            </a-tooltip>

                            <!-- Visibility -->
                            <a-tooltip placement="top">
                                <template #title>
                                    <div class="text-xs text-center">
                                        <b>{{$t('Commons.text.visibilidade')}}</b><br>
                                        {{$t('ThemeBuilder.Components.BackgroundPicker.text.alterna_a_exibicao_desta')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.no_resultado_final')}}
                                    </div>
                                </template>
                                <button 
                                    @click.stop="toggleVisibility(layer)" 
                                    class="text-gray-400 hover:text-primary-600 transition-colors"
                                >
                                    <Icon :name="layer.visible ? 'Eye' : 'EyeOff'" class="w-3 h-3" />
                                </button>
                            </a-tooltip>

                             <!-- Remove -->
                            <a-popconfirm
                                title="Remover Camada"
                                description="Tem certeza?"
                                ok-text="Sim"
                                cancel-text="Não"
                                :ok-button-props="{ danger: true }"
                                @confirm="removeLayer(index)"
                                @click.stop
                            >
                                <a-tooltip placement="top">
                                    <template #title>
                                        <div class="text-xs text-center">
                                            <b>{{$t('Commons.text.excluir_camada')}}</b><br>
                                            {{$t('ThemeBuilder.Components.BackgroundPicker.text.remove_permanentemente_esta')}}<br>{{$t('ThemeBuilder.Components.BackgroundPicker.text.camada_da_composicao')}}
                                        </div>
                                    </template>
                                    <button class="text-gray-400 hover:text-red-500 transition-colors ml-auto mr-1">
                                        <Icon name="Trash2" class="w-3 h-3" />
                                    </button>
                                </a-tooltip>
                            </a-popconfirm>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Layer Settings (Right Panel) -->
        <div class="picker-container flex-1 min-w-0 h-full flex flex-col pl-1 pr-1">
            
            <!-- Result View -->
            <div v-if="activeLayerId === 'result'" class="flex flex-col h-full pt-[3px] gap-4">
                <div class="border-b border-gray-300 pb-0 flex items-center justify-between shrink-0 ">
                    <h3 class="font-medium text-gray-800 flex items-center gap-2">
                        <div class="!p-0 rounded-lg bg-primary-50 text-primary-600">
                            <Icon name="Eye" class="w-4 h-4" />
                        </div>
                        {{$t('Commons.heading.resultado_final')}}
                    </h3>
                </div>
                
                <div class="flex-1 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-1">
                    <div class="w-full aspect-[5/1] rounded-lg border border-gray-200 shadow-sm bg-cover bg-center bg-checkerboard relative overflow-hidden" 
                         :style="previewStyle">
                    </div>
                    
                    <div class="flex flex-col gap-2">
                         <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">{{$t('ThemeBuilder.Components.BackgroundPicker.heading.resumo_das_camadas')}}</h4>
                         <div class="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 border border-gray-100">
                             <p v-if="layers.length === 0" class="text-gray-400 italic">{{$t('ThemeBuilder.Components.BackgroundPicker.text.nenhuma_camada_adicionada')}}</p>
                             <ul v-else class="flex flex-col gap-2">
                                 <li v-for="(layer, index) in layers" :key="layer.id" class="flex items-center gap-2 text-xs">
                                     <span class="font-mono text-gray-400 w-4">{{ index + 1 }}.</span>
                                     <span :class="{'line-through opacity-50': !layer.visible}">{{ getLayerName(layer) }}</span>
                                     <span class="text-gray-400 text-[10px]" v-if="layer.visible">({{ layer.opacity }}% - {{ getBlendModeLabel(layer.blendMode) }})</span>
                                 </li>
                             </ul>
                         </div>
                    </div>
                </div>
            </div>

            <div v-else-if="activeLayer" :key="activeLayer.id" class="flex flex-col h-full pt-1">
                <!-- Header -->
                <div class="border-b border-gray-300 pb-0 mb-2 flex items-center justify-between shrink-0 ">
                    <h3 class="font-medium text-gray-800 flex items-center gap-2">
                        <div class="!p-0 rounded-lg bg-primary-50 text-primary-600">
                            <Icon :name="getLayerIcon(activeLayer.type)" class="w-4 h-4" />
                        </div>
                        Configurar {{ getLayerName(activeLayer) }}
                    </h3>

                    <div class="flex items-center -mb-1">
                         <label class="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
                            <input type="checkbox" v-model="activeLayer.visible" @change="emitUpdate" class="rounded text-primary-600 focus:ring-primary-500 border-gray-300 w-3.5 h-3.5">
                            Visível
                        </label>
                    </div>
                </div>

                <div class="flex-1 overflow-y-auto custom-scrollbar pr-1 flex flex-col gap-5">
                    <!-- Common Settings: Opacity & Blend Mode -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col">
                            <label class="text-[10px] pt-1 uppercase font-bold text-gray-400 tracking-wider">Opacidade</label>
                            <div class="flex items-center gap-2 h-9">
                                <input 
                                    type="range" 
                                    v-model.number="activeLayer.opacity" 
                                    min="0" 
                                    max="100" 
                                    step="1"
                                    @input="emitUpdate"
                                    class="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                                />
                                <span class="text-xs font-mono text-gray-600 w-9 text-right bg-white border border-gray-200 rounded px-1">{{ activeLayer.opacity }}%</span>
                            </div>
                        </div>
                        <div class="flex flex-col gap-1.5">
                            <label class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{{$t('Commons.label.mesclagem')}}</label>
                            <select 
                                v-model="activeLayer.blendMode" 
                                @change="emitUpdate"
                                class="w-full text-xs border border-gray-200 rounded px-2 py-1 bg-white text-gray-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                            >
                                <option v-for="mode in blendModes" :key="mode.value" :value="mode.value">
                                    {{ mode.label }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <!-- Type Specific Settings -->
                    
                    <!-- IMAGE Settings -->
                    <div v-if="activeLayer.type === 'image'" class="flex flex-col gap-4">
                         <!-- File Upload -->
                         <div class="flex flex-col gap-2">
                            <label class="text-xs font-medium text-gray-700">{{$t('ThemeBuilder.Components.BackgroundPicker.label.arquivo_de_imagem')}}</label>
                            
                            <div v-if="activeLayer.data.url" class="relative group w-full h-40 border border-gray-200 rounded-lg bg-gray-50 bg-cover bg-center shadow-sm overflow-hidden"
                                :style="{ backgroundImage: `url(${activeLayer.data.url})` }">
                                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                <a-popconfirm
                                    title="Remover imagem"
                                    description="Tem certeza?"
                                    ok-text="Sim"
                                    cancel-text="Não"
                                    :ok-button-props="{ danger: true }"
                                    @confirm="removeLayerImage(activeLayer)"
                                >
                                    <button 
                                        class="absolute top-2 right-2 bg-white text-red-500 rounded-full p-1.5 shadow-md hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
                                        title="Remover imagem"
                                    >
                                        <Icon name="Trash2" class="w-4 h-4" />
                                    </button>
                                </a-popconfirm>
                            </div>
                            
                            <FieldUpload
                                v-else
                                class="w-full"
                                :fileList="[]"
                                :dragger="true"
                                :accept="'image/*'"
                                :maxCount="1"
                                :showUploadList="false"
                                :auto="true"
                                fieldKey="bgImage"
                                @uploaded="(file) => handleLayerImageUploaded(activeLayer, file)"
                            >
                                <div class="py-6 px-4 text-center">
                                    <div class="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-2 text-primary-500">
                                        <Icon name="ImagePlus" class="w-5 h-5" />
                                    </div>
                                    <p class="text-sm font-medium text-gray-600">{{$t('ThemeBuilder.Components.BackgroundPicker.text.clique_para_enviar')}}</p>
                                    <p class="text-xs text-gray-400 mt-1">JPG, PNG ou WEBP</p>
                                </div>
                            </FieldUpload>
                         </div>

                         <!-- Image Layout Settings -->
                         <div class="flex flex-col gap-4 pt-2 border-t border-gray-100 mt-2">
                             <div class="flex items-center justify-between">
                                <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">{{$t('Commons.heading.layout')}}</h4>
                             </div>

                             <!-- Size Mode -->
                             <div class="flex flex-col gap-2">
                                <label class="text-xs text-gray-600">Tamanho</label>
                                <div class="flex bg-gray-100 p-1 rounded-lg">
                                    <button 
                                        v-for="mode in [
                                            { id: 'cover', label: 'Preencher', icon: 'Maximize' },
                                            { id: 'contain', label: 'Ajustar', icon: 'Minimize' },
                                            { id: 'custom', label: '%', icon: 'Percent' }
                                        ]"
                                        :key="mode.id"
                                        @click="activeLayer.data.size = mode.id; emitUpdate()"
                                        :class="['flex-1 py-1.5 px-2 rounded-md text-[10px] font-medium transition-all flex items-center justify-center gap-1',
                                            activeLayer.data.size === mode.id 
                                                ? 'bg-white text-primary-600 shadow-sm' 
                                                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50']"
                                    >
                                        <Icon :name="mode.icon" class="w-3 h-3" />
                                        {{ mode.label }}
                                    </button>
                                </div>
                                
                                <!-- Custom Size Slider -->
                                <div v-if="activeLayer.data.size === 'custom'" class="flex items-center gap-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <input 
                                        type="range" 
                                        v-model.number="activeLayer.data.customSize" 
                                        min="1" 
                                        max="100" 
                                        step="1"
                                        @input="emitUpdate"
                                        class="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                                    />
                                    <span class="text-xs font-mono text-gray-600 w-9 text-right bg-white border border-gray-200 rounded px-1">{{ activeLayer.data.customSize || 100 }}%</span>
                                </div>
                             </div>

                             <!-- Position Grid -->
                             <div class="flex flex-col gap-2">
                                <div class="flex items-center justify-between">
                                    <label class="text-xs text-gray-600">Posição</label>
                                    <label class="flex items-center gap-1.5 text-[10px] text-gray-500 cursor-pointer">
                                        <input type="checkbox" 
                                            :checked="activeLayer.data.repeat === 'repeat'"
                                            @change="e => { activeLayer.data.repeat = e.target.checked ? 'repeat' : 'no-repeat'; emitUpdate(); }"
                                            class="rounded text-primary-600 focus:ring-primary-500 border-gray-300 w-3 h-3"
                                        >
                                        {{$t('Commons.placeholder.repetir')}}
                                    </label>
                                </div>
                                
                                <div class="grid grid-cols-3 gap-1 w-24 mx-auto bg-gray-50 p-1 rounded border border-gray-200">
                                    <button 
                                        v-for="pos in [
                                            'left top', 'center top', 'right top',
                                            'left center', 'center center', 'right center',
                                            'left bottom', 'center bottom', 'right bottom'
                                        ]"
                                        :key="pos"
                                        @click="activeLayer.data.position = pos; emitUpdate()"
                                        :class="['w-full aspect-square rounded hover:bg-primary-50 transition-colors border relative',
                                            (activeLayer.data.position || 'center center') === pos 
                                                ? 'bg-primary-100 border-primary-300 z-10' 
                                                : 'bg-white border-gray-100 text-gray-300']"
                                        :title="pos"
                                    >
                                        <div :class="['w-1.5 h-1.5 rounded-full absolute',
                                            (activeLayer.data.position || 'center center') === pos ? 'bg-primary-500' : 'bg-gray-300'
                                        ]"
                                        :style="{
                                            top: pos.includes('top') ? '4px' : pos.includes('bottom') ? 'auto' : '50%',
                                            bottom: pos.includes('bottom') ? '4px' : 'auto',
                                            left: pos.includes('left') ? '4px' : pos.includes('right') ? 'auto' : '50%',
                                            right: pos.includes('right') ? '4px' : 'auto',
                                            transform: (!pos.includes('top') && !pos.includes('bottom')) || (!pos.includes('left') && !pos.includes('right')) ? 'translate(-50%, -50%)' : 'none',
                                            marginTop: (!pos.includes('top') && !pos.includes('bottom')) && (pos.includes('left') || pos.includes('right')) ? '-3px' : '0', // Adjust for non-transform centering if needed, but transform handles it
                                            marginLeft: (!pos.includes('left') && !pos.includes('right')) && (pos.includes('top') || pos.includes('bottom')) ? '-3px' : '0'
                                        }"></div>
                                    </button>
                                </div>
                             </div>
                         </div>

                         <!-- Image Filters -->
                         <div class="flex flex-col gap-4 pt-2">
                             <div class="flex items-center justify-between">
                                <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">{{$t('Commons.heading.efeitos')}}</h4>
                             </div>
                            
                             <div class="grid grid-cols-1 gap-4">
                                <div class="flex flex-col gap-1.5">
                                    <div class="flex justify-between">
                                        <label class="text-xs text-gray-600">Desfoque (Blur)</label>
                                        <span class="text-xs font-mono text-gray-500">{{ activeLayer.data.blur || 0 }}px</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        v-model.number="activeLayer.data.blur" 
                                        min="0" 
                                        max="20" 
                                        step="1"
                                        @input="emitUpdate"
                                        class="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                                    />
                                </div>
                                
                                <div class="flex flex-col gap-1.5">
                                    <div class="flex justify-between">
                                        <label class="text-xs text-gray-600">Brilho</label>
                                        <span class="text-xs font-mono text-gray-500">{{ activeLayer.data.brightness || 100 }}%</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <span class="text-[10px] text-gray-400">{{$t('Commons.text.escuro')}}</span>
                                        <input 
                                            type="range" 
                                            v-model.number="activeLayer.data.brightness" 
                                            min="0" 
                                            max="200" 
                                            step="5"
                                            @input="emitUpdate"
                                            class="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                                        />
                                        <span class="text-[10px] text-gray-400">{{$t('Commons.text.claro')}}</span>
                                    </div>
                                </div>
                             </div>
                         </div>
                    </div>

                    <!-- SOLID Settings -->
                    <div v-else-if="activeLayer.type === 'solid'" class="flex flex-col gap-4">
                        <div class="flex flex-col gap-2">
                             <label class="text-xs font-medium text-gray-700">{{$t('ThemeBuilder.Components.BackgroundPicker.label.seletor_de_cor')}}</label>
                             <div class="flex items-center gap-3">
                                 <div class="w-12 h-12 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden ring-2 ring-transparent hover:ring-primary-100 transition-all">
                                     <input type="color" v-model="activeLayer.data.color" @input="emitUpdate" class="absolute -top-2 -left-2 w-20 h-20 cursor-pointer p-0 border-0" />
                                 </div>
                                 <div class="flex-1">
                                    <label class="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1 block">{{$t('Commons.label.hex_code')}}</label>
                                    <input type="text" v-model="activeLayer.data.color" @change="emitUpdate" class="w-full border border-gray-300 rounded px-3 py-2 text-sm uppercase font-mono focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none" />
                                 </div>
                             </div>
                        </div>
                    </div>

                    <!-- GRADIENT Settings -->
                    <div v-else-if="activeLayer.type === 'gradient'" class="flex flex-col gap-0 !mt-0 !px-0 !mx-0">
                      <label class="text-xs font-medium text-gray-500">{{$t('ThemeBuilder.Components.BackgroundPicker.label.editor_de_gradiente')}}</label>
                      <vue-gpickr 
                      class="!shadow-none !-mx-[10px] !px-0 !w-full"
                          :model-value="activeLayer.gpickrObj" 
                          @update:model-value="handleGradientUpdate"
                      />
                    </div>
                </div>

            </div>
            <div v-else class="h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                <div class="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center">
                    <Icon name="Layers" class="w-8 h-8 opacity-30" />
                </div>
                <p class="text-sm">{{$t('ThemeBuilder.Components.BackgroundPicker.text.selecione_uma_camada_para')}}</p>
                <p class="text-xs opacity-60 max-w-[200px] text-center">{{$t('ThemeBuilder.Components.BackgroundPicker.text.use_o_menu_lateral')}}</p>
            </div>
        </div>
      </div>
    </template>

    <!-- Trigger -->
    <div class="w-full h-8 rounded border border-gray-300 cursor-pointer flex items-center gap-2 !p-1 !py-0 hover:border-primary-500 transition-colors bg-white group">
        <div class="w-6 h-6 rounded border border-gray-200 shadow-sm bg-cover bg-center bg-checkerboard" :style="previewStyle"></div>
        <span class="text-xs text-gray-500 flex-1 truncate group-hover:text-gray-700">{{ layers.length }} camada(s) aplicada(s)</span>
        <Icon name="ChevronDown" class="w-4 h-4 text-gray-400 group-hover:text-primary-500" />
    </div>
    <AppModal
        v-model:open="deleteConfirmVisible"
        title="Excluir Camada?"
        size="sm"
        :z-index="2000"
    >
        <p>{{$t('ThemeBuilder.Components.BackgroundPicker.text.voce_tem_certeza_que')}}</p>
        <p class="text-xs text-gray-500 mt-2">{{$t('ThemeBuilder.Components.BackgroundPicker.text.esta_acao_nao_pode')}}</p>
        <template #footer>
          <div class="flex justify-end gap-2 w-full">
            <a-button @click="deleteConfirmVisible = false">Cancelar</a-button>
            <a-button danger type="primary" @click="confirmDeleteLayer">Sim, excluir</a-button>
          </div>
        </template>
    </AppModal>
    <AppModal
        v-model:open="pasteConfirmVisible"
        title="Substituir Estilo da Camada?"
        size="sm"
        :z-index="2000"
    >
        <p>{{$t('ThemeBuilder.Components.BackgroundPicker.text.voce_esta_prestes_a')}}</p>
        <p class="text-xs text-gray-500 mt-2">{{$t('ThemeBuilder.Components.BackgroundPicker.text.esta_acao_nao_pode')}}</p>
        <template #footer>
          <div class="flex justify-end gap-2 w-full">
            <a-button @click="pasteConfirmVisible = false">Cancelar</a-button>
            <a-button type="primary" @click="confirmPasteStyle">Sim, substituir</a-button>
          </div>
        </template>
    </AppModal>
  </a-popover>
</template>

<script>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import VueGpickr from 'vue-gpickr';
import Icon from '@/components/ui/Icon.vue';
import FieldUpload from '@/components/forms/FieldUpload.vue';
import AppModal from '@/components/ui/AppModal.vue';
import { generateBackgroundCSS, getLayerCSS } from '@utils/backgroundStyle';
import { Modal } from 'ant-design-vue';

// Shim for LinearGradient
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

export default {
  name: 'BackgroundPicker',
  components: {
    VueGpickr,
    Icon,
    FieldUpload,
    AppModal
  },
  props: {
    modelValue: {
      type: [String, Object],
      default: null
    },
    fileList: {
      type: Array,
      default: () => []
    },
    modalClasses: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue', 'update:fileList', 'update:modalClasses'],
  setup(props, { emit }) {
    // State
    const layers = ref([]);
    const activeLayerId = ref(null);
    const isSyncing = ref(false);
    const lastEmittedJSON = ref('');
    const draggedIndex = ref(null);
    const isOpen = ref(false);
    const pasteConfirmVisible = ref(false);
    const pendingPasteData = ref(null);
    const deleteConfirmVisible = ref(false);
    const pendingDeleteLayer = ref(null);

    const activeLayer = computed(() => {
        return layers.value.find(l => l.id === activeLayerId.value);
    });

    const onDragStart = (event, index) => {
        draggedIndex.value = index;
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.dropEffect = 'move';
    };

    const onDrop = (event, targetIndex) => {
        if (draggedIndex.value === null || draggedIndex.value === targetIndex) return;
        
        const item = layers.value.splice(draggedIndex.value, 1)[0];
        layers.value.splice(targetIndex, 0, item);
        
        draggedIndex.value = null;
        emitUpdate();
    };

    const blendModes = [
        { label: 'Normal', value: 'normal' },
        { label: 'Multiplicar', value: 'multiply' },
        { label: 'Tela', value: 'screen' },
        { label: 'Sobrepor', value: 'overlay' },
        { label: 'Escurecer', value: 'darken' },
        { label: 'Clarear', value: 'lighten' },
        { label: 'Subexposição de Cores', value: 'color-dodge' },
        { label: 'Superesposição de Cores', value: 'color-burn' },
        { label: 'Luz Direta', value: 'hard-light' },
        { label: 'Luz Suave', value: 'soft-light' },
        { label: 'Diferença', value: 'difference' },
        { label: 'Exclusão', value: 'exclusion' },
        { label: 'Matiz', value: 'hue' },
        { label: 'Saturação', value: 'saturation' },
        { label: 'Cor', value: 'color' },
        { label: 'Luminosidade', value: 'luminosity' },
    ];

    // Helper to prepare composite object from current state
    const prepareComposite = () => {
        return {
            type: 'composite',
            layers: layers.value.map(l => {
                const layerData = { ...l.data };
                
                // Ensure gradient value is up to date from gpickrObj
                if (l.type === 'gradient' && l.gpickrObj) {
                    console.log(`[prepareComposite] Processing layer ${l.id} gpickrObj:`, l.gpickrObj);
                    
                    layerData.gradientValue = l.gpickrObj.toString();
                    layerData.gradientType = l.gpickrObj.type || 'linear';
                    layerData.gradientAngle = l.gpickrObj.angle;
                    // Sync stops from gpickrObj to data
                    if (l.gpickrObj.stops) {
                         layerData.stops = l.gpickrObj.stops.map(s => {
                             if (Array.isArray(s)) {
                                 return { color: s[0], stop: s[1] * 100 };
                             } else {
                                 // Handle potential object format from library
                                 return { 
                                     color: s.color, 
                                     stop: (s.position !== undefined ? s.position : (s.offset !== undefined ? s.offset : 0)) * 100 
                                 };
                             }
                         }).sort((a, b) => a.stop - b.stop);
                    }
                    layerData.angle = l.gpickrObj.angle;
                }

                return {
                    id: l.id,
                    type: l.type,
                    visible: l.visible,
                    opacity: l.opacity,
                    blendMode: l.blendMode,
                    data: layerData
                };
            })
        };
    };

    // Generate Tailwind Arbitrary Classes
    const generateTailwindClasses = (css) => {
        if (!css) return '';
        const parts = [];
        const safe = (val) => val.toString().replace(/\s+/g, '_').replace(/,/g, '\\,').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
        
        // Simplified safe function that mainly handles spaces. 
        // Tailwind JIT is smart but complex values might need more careful escaping.
        // For now, replacing spaces with underscores is the most critical step.
        const simpleSafe = (val) => val.toString().replace(/\s+/g, '_');

        if (css.backgroundImage) parts.push(`bg-[image:${simpleSafe(css.backgroundImage)}]`);
        if (css.backgroundColor && css.backgroundColor !== 'transparent') parts.push(`bg-[color:${simpleSafe(css.backgroundColor)}]`);
        if (css.backgroundBlendMode) parts.push(`bg-blend-[${simpleSafe(css.backgroundBlendMode)}]`);
        if (css.backgroundSize) parts.push(`bg-[size:${simpleSafe(css.backgroundSize)}]`);
        if (css.backgroundPosition) parts.push(`bg-[position:${simpleSafe(css.backgroundPosition)}]`);
        if (css.backgroundRepeat) parts.push(`bg-[repeat:${simpleSafe(css.backgroundRepeat)}]`);
        
        return parts.join(' ');
    };

    const handleGradientUpdate = (val) => {
        if (!activeLayer.value || activeLayer.value.type !== 'gradient') return;
        
        // Directly update the object to ensure reactivity
        activeLayer.value.gpickrObj = val;
        // Force update call
        emitUpdate();
    };

    const emitUpdate = (payload) => {
        if (isSyncing.value) return;

        // If payload is provided by @change event and is a valid gradient object, sync it
        if (payload && typeof payload === 'object' && payload.stops && activeLayer.value && activeLayer.value.type === 'gradient') {
             activeLayer.value.gpickrObj = payload;
        }

        const composite = prepareComposite();
        const json = JSON.stringify(composite);
        
        // Avoid emitting if nothing changed
        if (json === lastEmittedJSON.value) return;

        lastEmittedJSON.value = json;
        emit('update:modelValue', composite);

        // Generate and emit classes
        const css = generateBackgroundCSS(composite);
        const classes = generateTailwindClasses(css);
        emit('update:modalClasses', classes);
    };

    const previewStyle = computed(() => {
        const composite = prepareComposite();
        return generateBackgroundCSS(composite);
    });

    const getLayerPreviewStyle = (layer) => {
        // We need a temporary layer object that matches what getLayerCSS expects
        const tempLayer = {
            ...layer,
            data: { ...layer.data }
        };
        if (layer.type === 'gradient' && layer.gpickrObj) {
            tempLayer.data.gradientValue = layer.gpickrObj.toString();
            // Sync stops for preview
             if (layer.gpickrObj.stops) {
                 tempLayer.data.stops = layer.gpickrObj.stops.map(s => {
                     if (Array.isArray(s)) {
                         return { color: s[0], stop: s[1] * 100 };
                     } else {
                         return { 
                             color: s.color, 
                             stop: (s.position !== undefined ? s.position : (s.offset !== undefined ? s.offset : 0)) * 100 
                         };
                     }
                 });
                 tempLayer.data.gradientType = layer.gpickrObj.type || 'linear';
                 tempLayer.data.angle = layer.gpickrObj.angle;
            }
        }
        
        const cssLayers = getLayerCSS(tempLayer);
        
        if (Array.isArray(cssLayers) && cssLayers.length > 0) {
            return {
                backgroundImage: cssLayers.map(l => l.image).join(', '),
                backgroundBlendMode: cssLayers.map(l => l.blend).join(', '),
                backgroundSize: cssLayers.map(l => l.size).join(', '),
                backgroundPosition: cssLayers.map(l => l.position).join(', '),
                backgroundRepeat: cssLayers.map(l => l.repeat).join(', ')
            };
        }
        
        return {};
    };


    // Helpers
    const getLayerName = (layer) => {
        if (layer.type === 'image') return 'Imagem';
        if (layer.type === 'solid') return 'Cor Sólida';
        if (layer.type === 'gradient') return 'Gradiente';
        return 'Camada';
    };
    
    const getLayerIcon = (type) => {
        if (type === 'image') return 'Image';
        if (type === 'solid') return 'Droplet';
        if (type === 'gradient') return 'Layout';
        return 'Layers';
    };

    const getBlendModeLabel = (value) => {
        const mode = blendModes.find(m => m.value === value);
        return mode ? mode.label : 'Normal';
    };

    // Layer Management
    const addLayer = (type) => {
        const id = Date.now() + Math.random().toString(36).substr(2, 9);
        const newLayer = {
            id,
            type,
            visible: true,
            opacity: 100,
            blendMode: 'normal',
            data: {}
        };

        if (type === 'solid') {
            newLayer.data = { color: '#000000' };
        } else if (type === 'gradient') {
             // Default VueGpickr object
             newLayer.gpickrObj = new LinearGradient({
                angle: 90,
                stops: [['#ffffff', 0], ['#000000', 1]]
            });
            newLayer.data = {
                angle: 90,
                stops: [{ color: '#ffffff', stop: 0 }, { color: '#000000', stop: 100 }]
            };
        } else if (type === 'image') {
            newLayer.data = { 
                url: '', 
                blur: 0, 
                brightness: 100,
                size: 'cover',
                customSize: 100,
                position: 'center center',
                repeat: 'no-repeat'
            };
        }

        // Add to top (start of array is bottom layer usually, but visually we list top to bottom)
        // Let's decide: index 0 is TOP layer (rendered last in CSS, but listed first).
        layers.value.unshift(newLayer);
        activeLayerId.value = id;
        emitUpdate();
    };

    const removeLayer = (index) => {
        layers.value.splice(index, 1);
        if (layers.value.length > 0) {
            activeLayerId.value = layers.value[0].id;
        } else {
            activeLayerId.value = null;
        }
        emitUpdate();
    };

    const moveLayer = (index, direction) => {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= layers.value.length) return;
        
        const item = layers.value.splice(index, 1)[0];
        layers.value.splice(newIndex, 0, item);
        emitUpdate();
    };
    
    const toggleVisibility = (layer) => {
        layer.visible = !layer.visible;
        emitUpdate();
    }

    // Layer Actions: Duplicate, Copy, Paste
    const duplicateLayer = (index) => {
        const layer = layers.value[index];
        const newLayer = JSON.parse(JSON.stringify(layer));
        newLayer.id = Date.now() + Math.random().toString(36).substr(2, 9);
        
        // Rehydrate Gradient Object if needed
        if (newLayer.type === 'gradient') {
            const angle = newLayer.data.angle || 90;
            const stops = newLayer.data.stops || [];
            const gpickrStops = stops.map(s => [s.color, s.stop / 100]);
            
            const gObj = new LinearGradient({
                angle: angle,
                stops: gpickrStops.length > 0 ? gpickrStops : [['#ffffff', 0], ['#000000', 1]]
            });
            gObj.type = newLayer.data.gradientType || 'linear';
            newLayer.gpickrObj = gObj;
        }

        // Insert at the same position (duplicate)
        layers.value.splice(index, 0, newLayer);
        activeLayerId.value = newLayer.id;
        emitUpdate();
    };

    const copyLayer = async (layer) => {
        try {
            const dataToCopy = {
                type: 'app-layer-style',
                layer: { ...layer, id: undefined, gpickrObj: undefined } // Remove ID and internal obj
            };
            await navigator.clipboard.writeText(JSON.stringify(dataToCopy));
            // Optional: Toast or feedback
        } catch (e) {
            console.error('Erro ao copiar camada:', e);
        }
    };

    const pasteLayer = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (!text) return;
            
            let data;
            try {
                data = JSON.parse(text);
            } catch { return; }

            if (data && data.type === 'app-layer-style' && data.layer) {
                const newLayer = { ...data.layer };
                newLayer.id = Date.now() + Math.random().toString(36).substr(2, 9);
                
                // Rehydrate Gradient
                if (newLayer.type === 'gradient') {
                     const angle = newLayer.data.angle || 90;
                     const stops = newLayer.data.stops || [];
                     const gpickrStops = stops.map(s => [s.color, s.stop / 100]);
                     
                     const gObj = new LinearGradient({
                         angle: angle,
                         stops: gpickrStops.length > 0 ? gpickrStops : [['#ffffff', 0], ['#000000', 1]]
                     });
                     gObj.type = newLayer.data.gradientType || 'linear';
                     newLayer.gpickrObj = gObj;
                }

                layers.value.unshift(newLayer);
                activeLayerId.value = newLayer.id;
                emitUpdate();
            }
        } catch (e) {
            console.error('Erro ao colar camada:', e);
        }
    };

    const pasteLayerStyle = async (targetLayer) => {
        try {
            const text = await navigator.clipboard.readText();
            if (!text) return;

            let data;
            try {
                data = JSON.parse(text);
            } catch { return; }

            if (data && data.type === 'app-layer-style' && data.layer) {
                // Open confirmation modal
                pendingPasteData.value = { targetLayer, data: data.layer };
                pasteConfirmVisible.value = true;
            }
        } catch (e) {
             console.error('Erro ao colar estilo:', e);
        }
    };

    const confirmPasteStyle = () => {
        if (!pendingPasteData.value) return;
        
        const { targetLayer, data } = pendingPasteData.value;
        
        targetLayer.type = data.type;
        targetLayer.data = JSON.parse(JSON.stringify(data.data));
        targetLayer.opacity = data.opacity;
        targetLayer.blendMode = data.blendMode;
        
        // Rehydrate Gradient
        if (targetLayer.type === 'gradient') {
                const angle = targetLayer.data.angle || 90;
                const stops = targetLayer.data.stops || [];
                const gpickrStops = stops.map(s => [s.color, s.stop / 100]);
                
                const gObj = new LinearGradient({
                    angle: angle,
                    stops: gpickrStops.length > 0 ? gpickrStops : [['#ffffff', 0], ['#000000', 1]]
                });
                gObj.type = targetLayer.data.gradientType || 'linear';
                targetLayer.gpickrObj = gObj;
        } else {
            delete targetLayer.gpickrObj;
        }

        emitUpdate();
        pasteConfirmVisible.value = false;
        pendingPasteData.value = null;
    };

    const confirmDeleteLayer = () => {
        if (!pendingDeleteLayer.value) return;
        
        const index = layers.value.findIndex(l => l.id === pendingDeleteLayer.value.id);
        if (index !== -1) {
            removeLayer(index);
        }
        
        deleteConfirmVisible.value = false;
        pendingDeleteLayer.value = null;
    };

    // Keyboard Shortcuts
    const handleKeydown = (e) => {
        if (!isOpen.value) return;

        // Check for active input/textarea to avoid interfering with text editing
        const tagName = document.activeElement.tagName.toLowerCase();
        if (tagName === 'input' || tagName === 'textarea' || document.activeElement.isContentEditable) {
            // Allow default behavior for inputs
            return; 
        }

        const isCtrl = e.ctrlKey || e.metaKey;
        const key = e.key.toLowerCase();

        if (key === 'delete' || key === 'backspace') {
             e.preventDefault();
             if (activeLayer.value && activeLayer.value.id !== 'result') {
                 pendingDeleteLayer.value = activeLayer.value;
                 deleteConfirmVisible.value = true;
             }
             return;
        }
        
        if (!isCtrl) return;

        switch (key) {
            case 'c':
                e.preventDefault();
                if (activeLayer.value) {
                    copyLayer(activeLayer.value);
                }
                break;
            case 'v':
                e.preventDefault();
                // If a layer is selected, ask to replace style
                if (activeLayer.value && activeLayer.value.id !== 'result') {
                    pasteLayerStyle(activeLayer.value);
                } else {
                    // Otherwise just paste as new layer
                    pasteLayer();
                }
                break;
            case 'd':
                e.preventDefault();
                if (activeLayer.value && activeLayer.value.id !== 'result') {
                    // Find index of active layer
                    const index = layers.value.findIndex(l => l.id === activeLayer.value.id);
                    if (index !== -1) {
                        duplicateLayer(index);
                    }
                }
                break;
        }
    };

    onMounted(() => {
        window.addEventListener('keydown', handleKeydown);
    });

    onUnmounted(() => {
        window.removeEventListener('keydown', handleKeydown);
    });
    
    // Image Handling
    const handleLayerImageUploaded = (layer, file) => {
        const url = file.url || file.blob || file.thumbUrl;
        layer.data.url = url;
        emitUpdate();
    };

    const removeLayerImage = (layer) => {
        layer.data.url = '';
        emitUpdate();
    };



    // Watchers for gradient updates
    watch(() => activeLayer.value?.gpickrObj, (newVal) => {
        if (newVal) {
             // Forçar atualização quando o objeto interno muda (reatividade profunda pode falhar no v-model do gpickr)
             // O evento @change já lida com a maior parte, mas isso garante
             emitUpdate();
        }
    }, { deep: true });

    // Initialization
    const initFromModel = () => {
        isSyncing.value = true;
        const mv = props.modelValue;
        
        layers.value = [];

        if (!mv) {
            isSyncing.value = false;
            return;
        }

        if (mv.type === 'composite' && Array.isArray(mv.layers)) {
            // New format - Deduplicate layers
            const seenIds = new Set();
            layers.value = mv.layers.filter(l => {
                // If it's a legacy layer, ensure we only have one of each type if they share the same generic ID
                if (l.id === 'legacy-solid' || l.id === 'legacy-gradient') {
                    if (seenIds.has(l.id)) return false;
                    seenIds.add(l.id);
                    return true;
                }
                // For other layers, check unique ID
                if (l.id && seenIds.has(l.id)) return false;
                if (l.id) seenIds.add(l.id);
                return true;
            }).map(l => {
                const layer = {
                    id: l.id || Date.now() + Math.random(),
                    type: l.type,
                    visible: l.visible !== undefined ? l.visible : true,
                    opacity: l.opacity ?? 100,
                    blendMode: l.blendMode || 'normal',
                    data: { ...l.data }
                };

                if (layer.type === 'gradient') {
                    // Rehydrate gpickr object
                    const stops = layer.data.stops || [];
                    const gpickrStops = stops.map(s => [s.color, s.stop / 100]);
                    
                    // Create object based on type (shim mostly handles linear, but we can try to pass type)
                    const gradientType = layer.data.gradientType || 'linear';
                    
                    // Use shim but override type if needed (Shim doesn't support type in constructor but we can set it)
                    const gObj = new LinearGradient({
                        angle: layer.data.angle || 90,
                        stops: gpickrStops.length > 0 ? gpickrStops : [['#ffffff', 0], ['#000000', 1]]
                    });
                    gObj.type = gradientType;
                    layer.gpickrObj = gObj;
                } else if (layer.type === 'image') {
                     // Ensure defaults for new layout props
                     layer.data.size = layer.data.size || 'cover';
                     layer.data.customSize = layer.data.customSize || 100;
                     layer.data.position = layer.data.position || 'center center';
                     layer.data.repeat = layer.data.repeat || 'no-repeat';
                }

                return layer;
            });
        } else {
            // Legacy format conversion
            // 1. Image (if present in fileList, but here we deal with modelValue config)
            // Actually image was handled separately in old code via `fileList`.
            // We need to merge that if possible, or rely on `mv` if it has image url.
            
            // 2. Solid
            if (mv.solidColor || (mv.type === 'solid' && mv.color) || typeof mv === 'string') {
                layers.value.push({
                    id: 'legacy-solid',
                    type: 'solid',
                    visible: true,
                    opacity: mv.solidOpacity ?? (mv.opacity ?? 100),
                    blendMode: mv.solidBlendMode ?? (mv.blendMode ?? 'normal'),
                    data: {
                        color: mv.solidColor || mv.color || (typeof mv === 'string' ? mv : '#ffffff')
                    }
                });
            }

            // 3. Gradient
            const hasGradient = mv.gradient || mv.stops || (mv.type === 'gradient');
            if (hasGradient) {
                const angle = mv.gradientAngle ?? (mv.angle ?? 90);
                const rawStops = mv.stops || mv.gradient || [];
                const stops = rawStops.map(s => {
                    if (Array.isArray(s)) return { color: s[0], stop: s[1] * 100 };
                    return { color: s.color, stop: s.stop ?? 0 };
                });
                
                const gpickrStops = stops.map(s => [s.color, s.stop / 100]);

                layers.value.push({
                    id: 'legacy-gradient',
                    type: 'gradient',
                    visible: true,
                    opacity: mv.gradientOpacity ?? (mv.opacity ?? 100),
                    blendMode: mv.gradientBlendMode ?? (mv.blendMode ?? 'normal'),
                    data: { angle, stops },
                    gpickrObj: new LinearGradient({ angle, stops: gpickrStops })
                });
            }
        }
        
        isSyncing.value = false;
    };

    watch(() => props.modelValue, (newVal) => {
        if (!isSyncing.value) {
            const json = JSON.stringify(newVal);
            if (json === lastEmittedJSON.value) {
                return;
            }
             initFromModel();
        }
    }, { deep: true, immediate: true });

    return {
        layers,
        activeLayerId,
        activeLayer,
        blendModes,
        addLayer,
        removeLayer,
        moveLayer,
        toggleVisibility,
        handleLayerImageUploaded,
        removeLayerImage,
        handleGradientUpdate,
        emitUpdate,
        previewStyle,
        getLayerName,
        getLayerIcon,
        getLayerPreviewStyle,
        getBlendModeLabel,
        onDragStart,
        onDrop,
        duplicateLayer,
        copyLayer,
        pasteLayer,
        pasteLayerStyle,
        confirmPasteStyle,
        pasteConfirmVisible,
        confirmDeleteLayer,
        deleteConfirmVisible,
        isOpen
    };
  }
}
</script>

<style scoped>
.bg-picker-popover .ant-popover-inner-content {
    padding: 0;
}
.bg-checkerboard {
  background-image:
    linear-gradient(45deg, #f0f0f0 25%, transparent 25%),
    linear-gradient(-45deg, #f0f0f0 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #f0f0f0 75%),
    linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
  background-size: 10px 10px;
  background-position: 0 0, 0 5px, 5px -5px, -5px 0px;
}
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f1f1; 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #ccc; 
  border-radius: 2px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #bbb; 
}
</style>