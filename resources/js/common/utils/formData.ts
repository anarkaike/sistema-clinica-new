
export function objectToFormData(
  obj: any,
  form?: FormData,
  namespace?: string
): FormData {
  const fd = form || new FormData();
  let formKey: string;

  for (const property in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, property)) {
      if (namespace) {
        formKey = namespace + '[' + property + ']';
      } else {
        formKey = property;
      }

      const value = obj[property];

      if (value instanceof Date) {
        fd.append(formKey, value.toISOString());
      } else if (value instanceof File) {
        fd.append(formKey, value);
      } else if (Array.isArray(value)) {
         value.forEach((element, index) => {
             const key = `${formKey}[${index}]`;
             if (typeof element === 'object' && element !== null && !(element instanceof File)) {
                  objectToFormData(element, fd, key);
             } else {
                  fd.append(key, String(element));
             }
         });
      } else if (typeof value === 'object' && value !== null && !(value instanceof File)) {
        objectToFormData(value, fd, formKey);
      } else {
         if (value === null || value === undefined) {
            fd.append(formKey, ''); 
         } else if (typeof value === 'boolean') {
             fd.append(formKey, value ? '1' : '0');
         } else {
             fd.append(formKey, String(value));
         }
      }
    }
  }

  return fd;
}

export function hasFile(data: any): boolean {
  if (data instanceof File) return true;
  if (Array.isArray(data)) return data.some(hasFile);
  if (typeof data === 'object' && data !== null) return Object.values(data).some(hasFile);
  return false;
}
