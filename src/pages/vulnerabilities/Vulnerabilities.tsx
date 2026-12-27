import { VulnerabilityProvider } from "./context/VulnerabilityContext";
import VulnerabilityAssignments from "./components/VulnerabilityAssignments";
import VulnerabilityProgress from "./components/VulnerabilityProgress";
import VulnerabilityExposure from "./components/VulnerabilityExposure";
import VulnerabilitySecurityPosture from "./components/VulnerabilitySecurityPosture";
import VulnerabilityFindingsBySeverity from "./components/VulnerabilityFindingsBySeverity";
import VulnerabilityDiscoveryRemediation from "./components/VulnerabilityDiscoveryRemediation";
import VulnerabilityOrganizationsByExposure from "./components/VulnerabilityOrganizationsByExposure";
import VulnerabilityAging from "./components/VulnerabilityAging";
import "./css/vulnerabilityDashboard.css";

function Vulnerabilities() {
    return (
        <div className="vulnerabilities-container">
            <h1>Vulnerability Intelligence</h1>
            <p className="subtitle">Security posture and remediation overview</p>
            <div className="vulnerability-charts-grid">
                <div className="span-2">
                    <VulnerabilitySecurityPosture />
                </div>
                <VulnerabilityFindingsBySeverity />
                <VulnerabilityDiscoveryRemediation />
                <VulnerabilityOrganizationsByExposure />
                <VulnerabilityAging />
            </div>
            <VulnerabilityProvider>
                <VulnerabilityProgress />
                <VulnerabilityExposure />
                <VulnerabilityAssignments />
            </VulnerabilityProvider>
        </div>
    )
}

export default Vulnerabilities;
