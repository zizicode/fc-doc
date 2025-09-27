export interface Video {
    id: string
    title: string
    iframeUrl: string
    id_module: string // Depende de su modulo
    created_at: string
    updated_at?: string
}

export interface Module {
    id: string
    bannerUrl: string
    title: string
    description: string
    status: boolean
    created_at: string
    updated_at?: string
}

export interface Campus {
    module: Module[]
    videos: Video[]
}