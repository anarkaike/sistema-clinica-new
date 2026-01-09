export interface ChangelogImage {
    name?: string
    description?: string
    image: string
}

export interface ChangelogModuleFile {
    name: string
    description: string
    path: string
}

export interface ChangelogModule {
    name: string
    files?: ChangelogModuleFile[]
}

export interface ChangelogParticipant {
    name: string
    role: string
    email?: string
}

export interface ChangelogVersion {
    version: string
    type: string
    name: string
    description: string
    image?: string
    images?: Array<ChangelogImage | string>
    date: string
    modules?: Array<ChangelogModule | string>
    screens?: ChangelogImage[]
    involved?: ChangelogParticipant[]
}

export interface ChangelogDuplicateWarning {
    message: string
    affected_versions: string[]
    recommendation: string
    why_happened: string
    how_to_fix: string
}

export interface ChangelogResponse {
    current_version: string
    versions: ChangelogVersion[]
    unviewed_versions: ChangelogVersion[]
    has_unviewed: boolean
    unviewed_count: number
    has_duplicates: boolean
    duplicate_versions: string[]
    duplicate_warning: ChangelogDuplicateWarning | null
}
