export interface IGlobalSearchResult {
    id: string;
    entityType: string;
    title: string;
    description: string;
    deepLink: string;
    status: string;
    timestamp: string;
}

export interface IGlobalSearchRequest {
    searchTerm: string;
    entityTypes?: string[];
    size?: number;
}
