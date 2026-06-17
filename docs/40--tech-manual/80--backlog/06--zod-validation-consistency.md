---
title: Débito · Zod Validation Consistency
subtitle: 06--zod-validation-consistency
description: Zod schemas para API requests/responses estão incomplete — alguns endpoints sem schema, outros com tipos inválidos.
author: Architecture Chapter
status: open
severity: MEDIUM
effort: 14 hours (1 semana)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Zod Validation Consistency

# ✅ Débito: Zod Validation Consistency

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-MÉDIA-yellow?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-14h-yellow?style=flat-square)

## 🔎 Problema

Zod schemas foram criados para alguns módulos mas estão **inconsistentes** em:

- **Cobertura**: Alguns endpoints têm schemas, outros não (ex: `GET /sales` sim, `GET /sales/{id}` não)
- **Tipos inválidos**: `z.any()` usado em lugar de tipos específicos
- **Validação fraca**: `z.string()` sem `.min()`, `.max()`, `.email()`
- **Falta de custom messages**: Mensagens de erro genéricas ao invés de user-friendly
- **Falta de `.parse()` em chamadas**: API responses não são validated at runtime

### Exemplo de Inconsistência

```typescript
// ✅ Alguns módulos têm schemas completos
// modules/sales/data/types.ts
const saleRequestSchema = z.object({
  items: z.array(saleItemSchema).min(1),
  discountAmount: z.number().min(0).max(100),
})

// ❌ Outros têm schemas parciais
// modules/appointments/data/types.ts
const appointmentSchema = z.object({
  date: z.string(),  // ❌ deveria ser z.date() ou z.string().datetime()
  time: z.any(),     // ❌ deveria ser time específico
  patientId: z.number(),  // ✅ ok
})

// ❌ Alguns faltam schema completamente
// modules/patients/data/api.ts
const response = await api.get(`/patients/${id}`)
// ❌ Sem schema.parse() — se response.data mudar, código quebra silenciosamente
return response.data as Patient
```

## 📊 Dados do Débito

| Módulo | Request Schema | Response Schema | Custom Messages | Runtime Validation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| sales | ✅ | ⚠️ partial | ✅ | ✅ | 80% |
| appointments | ❌ | ❌ | ❌ | ❌ | 20% |
| patients | ✅ | ⚠️ weak | ❌ | ❌ | 40% |
| finances | ⚠️ | ❌ | ❌ | ❌ | 30% |
| services | ❌ | ❌ | ❌ | ❌ | 10% |
| auth | ✅ | ✅ | ✅ | ✅ | 100% |

## ✅ Definição de Pronto (DoD)

### Phase 1: Audit Schemas
- [ ] Para cada módulo com API integration:
  - Listar todos os endpoints
  - Determinar se request schema existe
  - Determinar se response schema existe
  - Avaliar qualidade (são vagos, usam `.any()`, etc?)

### Phase 2: Write Complete Schemas
- [ ] Para cada endpoint, criar schemas **request** e **response**:
  ```typescript
  // modules/{entity}/data/types.ts
  
  // Request schemas
  export const createAppointmentSchema = z.object({
    patientId: z.number().positive('Patient ID must be positive'),
    serviceId: z.number().positive(),
    date: z.string().datetime('Invalid date format'),
    time: z.string().regex(/^\d{2}:\d{2}$/, 'Time must be HH:MM'),
    notes: z.string().max(500).optional(),
  })
  
  // Response schemas
  export const appointmentResponseSchema = z.object({
    id: z.number(),
    patientId: z.number(),
    serviceId: z.number(),
    date: z.string().datetime(),
    time: z.string(),
    status: z.enum(['scheduled', 'confirmed', 'cancelled', 'completed']),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
  })
  
  export type CreateAppointmentRequest = z.infer<typeof createAppointmentSchema>
  export type AppointmentResponse = z.infer<typeof appointmentResponseSchema>
  ```

### Phase 3: Add Custom Error Messages
- [ ] Zod error messages devem ser user-friendly:
  ```typescript
  const appointmentSchema = z.object({
    date: z.string({
      required_error: 'Data é obrigatória',
      invalid_type_error: 'Data deve ser texto',
    }).datetime('Format: YYYY-MM-DD HH:MM:SS'),
    
    time: z.string()
      .regex(/^\d{2}:\d{2}$/, 'Horário deve ser HH:MM'),
  })
  ```

### Phase 4: Update API Methods
- [ ] Adicionar `.parse()` ou `.parseAsync()` em todas as API calls:
  ```typescript
  // ✅ Antes (no validation)
  export const createAppointment = async (data: any) => {
    const response = await api.post('/appointments', data)
    return response.data as Appointment
  }
  
  // ✅ Depois (with validation)
  export const createAppointment = async (data: CreateAppointmentRequest) => {
    const validated = await createAppointmentSchema.parseAsync(data)
    const response = await api.post('/appointments', validated)
    return appointmentResponseSchema.parse(response.data)
  }
  ```

### Phase 5: Error Handling
- [ ] Criar handler para Zod parsing errors:
  ```typescript
  export const handleValidationError = (error: ZodError) => {
    if (error instanceof z.ZodError) {
      return error.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }))
    }
    throw error
  }
  ```
- [ ] Componentes mostram erros de validação ao usuário

### Phase 6: Testing & Documentation
- [ ] Unit tests para cada schema:
  ```typescript
  describe('appointmentSchema', () => {
    it('should validate correct appointment', () => {
      expect(appointmentSchema.parse({
        patientId: 1,
        date: '2026-06-17T14:00:00Z',
        // ...
      })).toBeDefined()
    })
    
    it('should reject invalid time format', () => {
      expect(() => appointmentSchema.parse({
        time: 'invalid'
      })).toThrow()
    })
  })
  ```
- [ ] Documentar padrão em [Data Validation](../20--project-architecture-patterns/backend-patterns/data-validation.md)

## 🎯 Resultado Esperado

```typescript
// ✅ Type-safe API integration
export const useAppointmentForm = () => {
  const submit = async (formData: CreateAppointmentRequest) => {
    try {
      // Validated at compile-time (TypeScript)
      // Validated at runtime (Zod)
      const response = await createAppointment(formData)
      
      // response é AppointmentResponse, não any
      console.log(response.id, response.status)
      
      return response
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fields = handleValidationError(error)
        // Mostrar errors ao usuário
      }
      throw error
    }
  }
  
  return { submit }
}
```

## 🔗 Recursos

- Zod Docs: [zod.dev](https://zod.dev)
- API Contract First: [Validation Patterns](../20--project-architecture-patterns/backend-patterns/data-validation.md)

---

> 🔗 **Veja também**: [Type Safety Migration](01--type-safety-migration.md)
