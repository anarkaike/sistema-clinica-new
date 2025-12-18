export function hexToRgba(hex, alpha) {
    if (!hex) return `rgba(0,0,0,${alpha})`;
    
    const color = hex.toString().trim();
    const lowerColor = color.toLowerCase();

    // Handle existing rgb/rgba strings
    if (lowerColor.startsWith('rgb')) {
        // Parse r, g, b
        const matches = color.match(/rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d\.]+)?\)/i);
        if (matches) {
            const r = matches[1];
            const g = matches[2];
            const b = matches[3];
            
            // If existing alpha is present, we might want to combine it, 
            // but usually we just want to apply the layer opacity.
            // If the user wants to preserve original alpha, we need to parse it.
            const alphaMatch = color.match(/rgba?\(.*,\s*([\d\.]+)\s*\)/i);
            let finalAlpha = alpha;
            
            if (alphaMatch && alphaMatch[1]) {
                 const currentAlpha = parseFloat(alphaMatch[1]);
                 finalAlpha = (currentAlpha * alpha).toFixed(3);
            }
            
            return `rgba(${r}, ${g}, ${b}, ${finalAlpha})`;
        }
        return color; // Fallback
    }
  
    if (color.startsWith('#')) {
        let hexStr = color.substring(1);
        
        // Normalize short hex #RGB -> #RRGGBB
        if (hexStr.length === 3) {
            hexStr = hexStr.split('').map(char => char + char).join('');
        }
        // Normalize short hex with alpha #RGBA -> #RRGGBBAA
        if (hexStr.length === 4) {
             hexStr = hexStr.split('').map(char => char + char).join('');
        }
        
        // Parse #RRGGBB
        if (hexStr.length === 6) {
            const r = parseInt(hexStr.substring(0, 2), 16);
            const g = parseInt(hexStr.substring(2, 4), 16);
            const b = parseInt(hexStr.substring(4, 6), 16);
            return `rgba(${r},${g},${b},${alpha})`;
        }
        
        // Parse #RRGGBBAA
        if (hexStr.length === 8) {
            const r = parseInt(hexStr.substring(0, 2), 16);
            const g = parseInt(hexStr.substring(2, 4), 16);
            const b = parseInt(hexStr.substring(4, 6), 16);
            const a = parseInt(hexStr.substring(6, 8), 16);
            
            // Combine hex alpha with layer alpha
            const finalAlpha = ((a / 255) * alpha).toFixed(3);
            
            return `rgba(${r},${g},${b},${finalAlpha})`;
        }
    }

    // Return original if unknown format (e.g. named colors)
    return color;
}

/**
 * Returns an array of layer objects for a given layer config.
 * Each object has: { image, size, position, repeat, blend }
 */
export function getLayerCSS(layer) {
    if (!layer.visible) return [];
    
    // Default properties
    const defaults = {
        size: 'cover',
        position: 'center',
        repeat: 'no-repeat',
        blend: layer.blendMode || 'normal'
    };
    
    if (layer.type === 'image') {
        const url = layer.data?.url;
        if (!url) return [];
        
        const blur = layer.data?.blur || 0;
        const brightness = layer.data?.brightness !== undefined ? layer.data.brightness : 100;
        
        // Resolve Size
        let size = 'cover';
        if (layer.data?.size === 'contain') size = 'contain';
        else if (layer.data?.size === 'custom') {
            size = `${layer.data?.customSize || 100}%`;
        }
        
        // Resolve Position
        let position = layer.data?.position || 'center';

        // Resolve Repeat
        const repeat = layer.data?.repeat || 'no-repeat';

        const defaults = {
            size: size,
            position: position,
            repeat: repeat,
            blend: layer.blendMode || 'normal'
        };
        
        let imagePart = `url('${url}')`;
        
        // Handle Blur (SVG)
        if (blur > 0) {
            const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <filter id="blur">
      <feGaussianBlur stdDeviation="${blur}" />
    </filter>
  </defs>
  <image href="${url}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" filter="url(#blur)" />
</svg>`.trim().replace(/\n/g, '').replace(/\s+/g, ' ');
            
            const encodedSvg = encodeURIComponent(svg)
                .replace(/'/g, '%27')
                .replace(/\(/g, '%28')
                .replace(/\)/g, '%29');
                
            imagePart = `url('data:image/svg+xml,${encodedSvg}')`;
        }

        const layers = [];
        
        // Brightness Overlay (Top of the image stack)
        if (brightness !== 100) {
            let color;
             if (brightness < 100) {
                // Darken
                const alpha = ((100 - brightness) / 100).toFixed(2);
                color = `rgba(0,0,0,${alpha})`;
            } else {
                // Lighten
                const alpha = ((brightness - 100) / 100).toFixed(2);
                color = `rgba(255,255,255,${alpha})`;
            }
            layers.push({
                image: `linear-gradient(0deg, ${color}, ${color})`,
                ...defaults,
                blend: 'normal' // Overlay blends normally over the image to darken/lighten it
            });
        }
        
        // The Image itself
        layers.push({
            image: imagePart,
            ...defaults
        });
        
        return layers;
    }
    
    if (layer.type === 'solid') {
        const color = layer.data?.color || '#ffffff';
        const opacity = (layer.opacity !== undefined ? layer.opacity : 100) / 100;
        const rgba = hexToRgba(color, opacity);
        return [{
            image: `linear-gradient(0deg, ${rgba}, ${rgba})`,
            ...defaults
        }];
    }
    
    if (layer.type === 'gradient') {
        const angle = layer.data?.angle || 90;
        const stops = layer.data?.stops || [];
        const opacity = (layer.opacity !== undefined ? layer.opacity : 100) / 100;
        const type = layer.data?.gradientType || 'linear';
        
        const gradientStops = stops
            .map(stop => {
                let color, position;
                if (Array.isArray(stop)) {
                    color = stop[0];
                    position = stop[1] * 100;
                } else {
                    color = stop.color;
                    position = stop.stop !== undefined ? stop.stop : (stop.position || 0);
                }
                return { color, position };
            })
            .sort((a, b) => a.position - b.position)
            .map(s => `${hexToRgba(s.color, opacity)} ${s.position}%`)
            .join(', ');
        
        let image;
        if (type === 'radial') {
             image = `radial-gradient(circle at center, ${gradientStops})`;
        } else {
             image = `linear-gradient(${angle}deg, ${gradientStops})`;
        }
        
        return [{
            image: image,
            ...defaults
        }];
    }
    
    return [];
}

export function generateBackgroundCSS(bgConfig, bgFiles = []) {
    if (!bgConfig) return {};
    
    // Case 1: Composite Layers (New System)
    if (bgConfig.type === 'composite' && Array.isArray(bgConfig.layers)) {
        const validLayers = bgConfig.layers.filter(l => l.visible);
        
        if (validLayers.length === 0) return { backgroundColor: '#ffffff' };

        const allSubLayers = [];
        
        validLayers.forEach(layer => {
            const result = getLayerCSS(layer);
            if (Array.isArray(result)) {
                allSubLayers.push(...result);
            } else if (result) {
                // Should not happen with new getLayerCSS but for safety
                allSubLayers.push(result); 
            }
        });

        return {
            backgroundImage: allSubLayers.map(l => l.image).join(', '),
            backgroundBlendMode: allSubLayers.map(l => l.blend).join(', '),
            backgroundSize: allSubLayers.map(l => l.size).join(', '),
            backgroundPosition: allSubLayers.map(l => l.position).join(', '),
            backgroundRepeat: allSubLayers.map(l => l.repeat).join(', '),
            backgroundColor: '#ffffff'
        };
    }

    // Case 2: Legacy / Intermediate Fallback
    const styles = {}
    const layers = []
    
    // Imagem de fundo (Bottom Layer) - Try to find from files or config
    let imageUrl = null;
    if (bgFiles && bgFiles.length > 0) {
         const bgImage = bgFiles[0];
         imageUrl = bgImage ? (bgImage.blob || bgImage.url || bgImage.thumbUrl) : null;
    }
    // If no file provided (e.g. runtime), check if config has image url (legacy)
    if (!imageUrl && bgConfig.imageUrl) {
        imageUrl = bgConfig.imageUrl;
    }

    // --- Layer 1: Gradient (Top) ---
    const hasGradient = (bgConfig.type === 'composite' && bgConfig.stops) || bgConfig.gradient || bgConfig.stops || (bgConfig.type === 'gradient');
    
    if (hasGradient) {
        const alpha = (bgConfig.gradientOpacity !== undefined ? bgConfig.gradientOpacity : (bgConfig.opacity !== undefined ? bgConfig.opacity : 100)) / 100;
        
        const rawStops = Array.isArray(bgConfig.stops) ? bgConfig.stops : (Array.isArray(bgConfig.gradient) ? bgConfig.gradient : []);
        if (rawStops.length > 0) {
            const gradientStops = [...rawStops]
                .sort((a, b) => (a?.stop || 0) - (b?.stop || 0))
                .map(stop => {
                    const color = stop?.color || '#ffffff';
                    return `${hexToRgba(color, alpha)} ${stop?.stop !== undefined ? stop.stop : (stop?.position || 0)}%`;
                })
                .join(', ');
            
            const angle = bgConfig.gradientAngle !== undefined ? bgConfig.gradientAngle : (bgConfig.angle || 90);
            layers.push(`linear-gradient(${angle}deg, ${gradientStops})`);
            
            const mode = bgConfig.gradientBlendMode || bgConfig.blendMode || 'normal';
            
            styles.backgroundBlendMode = styles.backgroundBlendMode 
                ? `${mode}, ${styles.backgroundBlendMode}` 
                : mode;
        }
    }

    // --- Layer 2: Solid (Middle) ---
    const hasSolid = (bgConfig.type === 'composite' && bgConfig.solidColor) || bgConfig.solidColor || (bgConfig.type === 'solid' && bgConfig.color) || (typeof bgConfig === 'string');
    
    if (hasSolid) {
        let color = '#ffffff';
        if (bgConfig.solidColor) color = bgConfig.solidColor;
        else if (bgConfig.color) color = bgConfig.color;
        else if (typeof bgConfig === 'string') color = bgConfig;
        
        const alpha = (bgConfig.solidOpacity !== undefined ? bgConfig.solidOpacity : (bgConfig.opacity !== undefined ? bgConfig.opacity : 100)) / 100;
        const rgba = hexToRgba(color, alpha);
        
        layers.push(`linear-gradient(0deg, ${rgba}, ${rgba})`);
        
        const mode = bgConfig.solidBlendMode || (bgConfig.type === 'solid' ? bgConfig.blendMode : 'normal') || 'normal';
        
        if (layers.length > 1) {
            styles.backgroundBlendMode = styles.backgroundBlendMode 
                ? `${styles.backgroundBlendMode}, ${mode}` 
                : mode;
        } else {
            styles.backgroundBlendMode = mode;
        }
    }

    // --- Layer 3: Image (Bottom) ---
    if (imageUrl) {
        layers.push(`url(${imageUrl})`);
        
        if (layers.length > 1) {
            styles.backgroundBlendMode = styles.backgroundBlendMode 
                ? `${styles.backgroundBlendMode}, normal` 
                : 'normal';
        }
    }
    
    styles.backgroundImage = layers.join(', ');
    if (layers.length > 0) {
        styles.backgroundSize = layers.map(() => 'cover').join(', ');
        styles.backgroundPosition = layers.map(() => 'center').join(', ');
        styles.backgroundRepeat = layers.map(() => 'no-repeat').join(', ');
        styles.backgroundColor = '#ffffff';
    } else {
        styles.backgroundColor = '#ffffff';
    }
    
    return styles;
}
