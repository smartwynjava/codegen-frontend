export interface CoderWorkspace {
    auto_off_threshold: number;
    autostart_enabled: boolean;
    cpu_cores: number;
    created_at: string;
    disk_gb: number;
    gpus: number;
    id: string;
    image_digest: string;
    image_id: string;
    image_tag: string;
    last_built_at: string;
    last_connection_at: string;
    last_opened_at: string;
    latest_stat: WorkspaceLatestStat;
    memory_gb: number;
    name: string;
    namespace: string;
    organization_id: string;
    rebuild_messages: WorkspaceRebuildMessage[];
    resource_pool_id: string;
    state: string;
    template_version_id: string;
    updated_at: string;
    updating: boolean;
    use_container_vm: boolean;
    user_id: string;
    username: string;

}

export interface WorkspaceRebuildMessage {
	required: boolean;
	text: string;
}

export interface WorkspaceLatestStat {
    container_status: string;
    cpu_total: number;
    cpu_usage: number;
    disk_total: number;
    disk_used: number;
    last_online: string;
    memory_total: number;
    memory_usage: number;
    reason: string;
    stat_error: string;
    time: string;
}