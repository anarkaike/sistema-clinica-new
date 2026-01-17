export interface Plan {
    id: number
    plan_id: number
    name: string
    description?: string | null
    price: number
    billing_cycle?: string | null
    is_active: boolean
    created_by?: number | null
    updated_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    // Relacionamentos
    modules?: PlanModule[]
}

export interface PlanModule {
    id: number
    plan_id: number
    module_id: number
    module?: Module | null
}

export interface Module {
    id: number
    module_id: number
    name: string
    slug: string
    description?: string | null
    icon?: string | null
    is_active: boolean
}
