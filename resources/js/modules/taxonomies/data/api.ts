import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '@services/http'
import type { Taxonomy } from '../domain/model'
import { TaxonomySchema, CreateTaxonomyInput, UpdateTaxonomyInput } from '../domain/validation'

const BASE_PATH = '/v1/taxonomies'

export async function listTaxonomies(params: { type?: string; parent_id?: number | null; is_global?: boolean; market_vertical_id?: number; search?: string; page?: number; per_page?: number }) {
    const flat: Record<string, any> = {}
    if (params.type) flat.type = params.type
    if (params.parent_id !== undefined) flat.parent_id = params.parent_id
    if (params.is_global !== undefined) flat.is_global = params.is_global
    if (params.market_vertical_id) flat.market_vertical_id = params.market_vertical_id
    if (params.search) flat.search = params.search
    if (params.page) flat.page = params.page
    if (params.per_page) flat.limit = params.per_page
    const data = await getJSON(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => TaxonomySchema.parse({ ...e, id: e.taxonomy_id || e.id })) as Taxonomy[]
    return { taxonomies: rows, meta: data?.meta || {} }
}

export async function listTaxonomiesNoCache(params: { type?: string; parent_id?: number | null; is_global?: boolean; market_vertical_id?: number; search?: string; page?: number; per_page?: number }) {
    const flat: Record<string, any> = {}
    if (params.type) flat.type = params.type
    if (params.parent_id !== undefined) flat.parent_id = params.parent_id
    if (params.is_global !== undefined) flat.is_global = params.is_global
    if (params.market_vertical_id) flat.market_vertical_id = params.market_vertical_id
    if (params.search) flat.search = params.search
    if (params.page) flat.page = params.page
    if (params.per_page) flat.limit = params.per_page
    const data = await getJSONNoCache(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => TaxonomySchema.parse({ ...e, id: e.taxonomy_id || e.id })) as Taxonomy[]
    return { taxonomies: rows, meta: data?.meta || {} }
}

export async function getTaxonomyById(id: number) {
    const data = await getJSON(`${BASE_PATH}/${id}`)
    const taxonomy = data?.data || data
    return TaxonomySchema.parse({ ...taxonomy, id: taxonomy.taxonomy_id || taxonomy.id }) as Taxonomy
}

export async function createTaxonomy(payload: any) {
    const parsed = CreateTaxonomyInput.parse(payload)
    const data = await postJSON(BASE_PATH, parsed)
    const taxonomy = data?.data || data
    return TaxonomySchema.parse({ ...taxonomy, id: taxonomy.taxonomy_id || taxonomy.id }) as Taxonomy
}

export async function updateTaxonomy(id: number, payload: any) {
    const parsed = UpdateTaxonomyInput.parse(payload)
    const data = await putJSON(`${BASE_PATH}/${id}`, parsed)
    const taxonomy = data?.data || data
    return TaxonomySchema.parse({ ...taxonomy, id: taxonomy.taxonomy_id || taxonomy.id }) as Taxonomy
}

export async function removeTaxonomy(id: number) {
    await deleteJSON(`${BASE_PATH}/${id}`)
    return { id }
}
