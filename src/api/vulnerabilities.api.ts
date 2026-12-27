import type {
    ActiveVulnerabilitiesResponse,
    DiscoveryRemediationResponse,
    ExposureResponse,
    FindingsBySeverityResponse,
    OrganizationsByExposureResponse,
    SecurityPostureResponse,
    VulnerabilityAgingResponse,
} from "../types/vulnerabilityDashboard";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

async function getJson<T>(path: string): Promise<T> {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
}

export async function getVulnerabilities() {
    const response = await fetch("/mock/vulnerabilities.json");
    return response.json();
}

export function getSecurityPosture(days = 90) {
    return getJson<SecurityPostureResponse>(`/api/sentinel/v1/vulnerabilities/security-posture?days=${days}`);
}

export function getFindingsBySeverity() {
    return getJson<FindingsBySeverityResponse>("/api/sentinel/v1/vulnerabilities/findings-by-severity");
}

export function getDiscoveryVsRemediation(days = 90) {
    return getJson<DiscoveryRemediationResponse>(`/api/sentinel/v1/vulnerabilities/discovery-vs-remediation?days=${days}`);
}

export function getOrganizationsByExposure() {
    return getJson<OrganizationsByExposureResponse>("/api/sentinel/v1/vulnerabilities/organizations-by-exposure");
}

export function getVulnerabilityAging() {
    return getJson<VulnerabilityAgingResponse>("/api/sentinel/v1/vulnerabilities/aging");
}

export function getVulnerabilityExposure(days?: number) {
    const params = new URLSearchParams({ series: "created" });
    if (days) {
        params.set("days", String(days));
    }
    return getJson<ExposureResponse>(`/api/sentinel/v1/vulnerabilities/organizations-by-exposure?${params}`);
}

export function getActiveVulnerabilities() {
    return getJson<ActiveVulnerabilitiesResponse>("/api/sentinel/v1/vulnerabilities/findings-by-severity?include=active");
}
