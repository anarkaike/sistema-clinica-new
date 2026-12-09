import axios from 'axios'

export function useExport() {
  const downloadExport = async (entityKey: string, target: string, businessId: number, params: any) => {
    try {
      const response = await axios.post(`/api/v1/exports/entity`, {
        key: entityKey,
        target: target,
        business_id: businessId,
        params: params,
        options: { download: true }
      }, {
        responseType: 'blob'
      })
  
      const contentType = String(response.headers['content-type'] || 'application/octet-stream')
      if (contentType.includes('application/json')) {
          const text = await response.data.text()
          try {
              const json = JSON.parse(text)
              console.error('Export API Error:', json)
              // Could show a notification here
          } catch (e) {
              console.error('Export API Error (Raw):', text)
          }
          return
      }

      const blob = new Blob([response.data], { type: contentType })
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      
      const disposition = String(response.headers['content-disposition'] || '')
      let filename = `export-${entityKey}.${target === 'image_png' ? 'png' : 'pdf'}`
      
      if (disposition && disposition.indexOf('attachment') !== -1) {
          const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
          const matches = filenameRegex.exec(disposition);
          if (matches != null && matches[1]) { 
            filename = matches[1].replace(/['"]/g, '');
          }
      }
      
      link.download = filename
      link.click()
    } catch (e) {
      console.error('Download failed', e)
    }
  }

  return { downloadExport }
}
