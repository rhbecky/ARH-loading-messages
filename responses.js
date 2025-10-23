// Response database for Red Hat OpenShift scenarios - Updated
const responseDatabase = {
    responses: [
        {
            id: 'high-confidence-expert',
            keywords: ['expert', 'advanced', 'production', 'enterprise', 'best practices', 'optimization'],
            response: "For enterprise-grade OpenShift deployments, focus on high availability, security hardening, and performance optimization. Implement proper RBAC policies, use certified operators, and follow Red Hat's enterprise deployment patterns for production workloads.",
            confidence: 91,
            resources: [
                {
                    title: "Enterprise Deployment Guide",
                    platform: "Red Hat Consulting",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 98,
                    description: "Comprehensive enterprise deployment patterns and best practices for large-scale OpenShift implementations."
                },
                {
                    title: "Security Hardening Checklist",
                    platform: "Red Hat Security",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 95,
                    description: "Detailed security hardening guide for production OpenShift environments including compliance and audit requirements."
                }
            ]
        },
        {
            id: 'openshift-getting-started',
            keywords: ['getting started', 'get started', 'begin', 'start', 'new', 'first time', 'setup'],
            response: "To get started with Red Hat OpenShift, you'll need to first set up your cluster environment. OpenShift provides a comprehensive container platform that simplifies deployment and management of applications. I recommend starting with the OpenShift Local for development, or exploring our managed cloud offerings like Red Hat OpenShift Service on AWS (ROSA).",
            confidence: 78,
            resources: [
                {
                    title: "Getting Started Guide",
                    platform: "Red Hat Documentation",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 82,
                    description: "Complete step-by-step guide for new OpenShift users covering installation, basic concepts, and first deployment."
                },
                {
                    title: "OpenShift Learning Path",
                    platform: "Red Hat Training",
                    product: "OpenShift Container Platform 4.x, OpenShift Container Platform 3.x",
                    confidence: 75,
                    description: "Structured learning modules covering OpenShift fundamentals, from container basics to advanced orchestration."
                },
                {
                    title: "OpenShift Local Setup",
                    platform: "Red Hat Developer",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 77,
                    description: "Quick setup guide for OpenShift Local development environment with troubleshooting tips."
                }
            ]
        },
        {
            id: 'ubuntu-rhel-migration',
            keywords: ['ubuntu', 'migration', 'switch', 'migrate', 'rhel', 'red hat enterprise', 'convert'],
            response: "To switch from Ubuntu to Red Hat Enterprise Linux (RHEL), back up your data and document installed software. Install the OS, then use dnf instead of apt, and adjust scripts accordingly. Register your system with Red Hat or enable EPEL for extra packages.",
            confidence: 92,
            resources: [
                {
                    title: "RHEL Migration Guide",
                    platform: "Red Hat Knowledgebase",
                    product: "Red Hat Enterprise Linux 8.x, Red Hat Enterprise Linux 9.x",
                    confidence: 94,
                    description: "Comprehensive migration guide covering system preparation, package management differences, and configuration updates."
                },
                {
                    title: "Package Manager Comparison",
                    platform: "Red Hat Documentation",
                    product: "Red Hat Enterprise Linux 8.x, Red Hat Enterprise Linux 9.x",
                    confidence: 90,
                    description: "Detailed comparison between apt and dnf package managers with command equivalents and migration tips."
                }
            ]
        },
        {
            id: 'deployment-troubleshooting',
            keywords: ['deployment', 'failed', 'error', 'troubleshoot', 'issue', 'problem', 'not working'],
            response: "When troubleshooting OpenShift deployment issues, start by checking pod status with 'oc get pods' and examining logs using 'oc logs <pod-name>'. Common issues include resource constraints, image pull failures, or configuration errors. Check events with 'oc get events' for detailed error messages.",
            confidence: 78,
            resources: [
                {
                    title: "Deployment Troubleshooting",
                    platform: "OpenShift Documentation",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 89,
                    description: "Step-by-step troubleshooting guide for common deployment failures including resource limits and image issues."
                },
                {
                    title: "Pod Diagnostics Guide",
                    platform: "Red Hat Support",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 85,
                    description: "Comprehensive guide to diagnosing and resolving pod-related issues in OpenShift environments."
                }
            ]
        },
        {
            id: 'subscription-licensing',
            keywords: ['subscription', 'license', 'entitlement', 'renewal', 'cost', 'pricing', 'support'],
            response: "Red Hat subscriptions provide access to software, updates, and support. Your subscription includes entitlements for specific products and support levels. You can manage subscriptions through the Red Hat Customer Portal, where you can view usage, renew subscriptions, and access support resources.",
            confidence: 69,
            resources: [
                {
                    title: "Subscription Management",
                    platform: "Red Hat Customer Portal",
                    product: "All products",
                    confidence: 72,
                    description: "Complete guide to managing Red Hat subscriptions, including activation, renewal, and entitlement allocation."
                },
                {
                    title: "Support Service Guide",
                    platform: "Red Hat Support",
                    product: "All products",
                    confidence: 68,
                    description: "Overview of Red Hat support services, response times, and how to effectively use your support entitlements."
                },
                {
                    title: "Licensing Best Practices",
                    platform: "Red Hat Knowledgebase",
                    product: "All products",
                    confidence: 67,
                    description: "Best practices for managing Red Hat licenses and optimizing your subscription usage across environments."
                }
            ]
        },
        {
            id: 'container-platform-setup',
            keywords: ['container platform', 'setup', 'install', 'configuration', 'cluster', 'nodes'],
            response: "Setting up OpenShift Container Platform involves planning your cluster architecture, preparing infrastructure, and running the installation program. Key considerations include node sizing, networking configuration, storage requirements, and high availability setup for production environments.",
            confidence: 77,
            resources: [
                {
                    title: "Installation Planning Guide",
                    platform: "OpenShift Documentation",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 88,
                    description: "Comprehensive planning guide covering infrastructure requirements, sizing recommendations, and pre-installation checklists."
                },
                {
                    title: "Network Configuration Best Practices",
                    platform: "Red Hat Knowledgebase",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 82,
                    description: "Best practices for configuring networking in OpenShift including SDN options, load balancing, and security considerations."
                }
            ]
        },
        {
            id: 'openshift-limits',
            keywords: ['limits', 'calculator', 'sizing', 'capacity', 'resources', 'planning'],
            response: "OpenShift resource limits help ensure fair resource allocation and prevent resource exhaustion. Use resource quotas and limit ranges to control CPU, memory, and storage consumption per project. The OpenShift sizing calculator can help determine appropriate limits based on your workload requirements.",
            confidence: 90,
            resources: [
                {
                    title: "OpenShift Limits Calculator",
                    platform: "Red Hat Knowledgebase",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 85,
                    description: "Interactive tool to calculate optimal resource limits and quotas based on workload characteristics and cluster capacity."
                },
                {
                    title: "Resource Management Guide",
                    platform: "OpenShift Documentation",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 91,
                    description: "Detailed guide on implementing and managing resource quotas, limit ranges, and cluster resource allocation strategies."
                }
            ]
        },
        {
            id: 'medium-confidence-general',
            keywords: ['general', 'overview', 'basics', 'introduction', 'what is', 'explain'],
            response: "OpenShift is Red Hat's enterprise Kubernetes platform that provides container orchestration, developer tools, and operational capabilities. It extends Kubernetes with additional features for security, networking, and application lifecycle management.",
            confidence: 70,
            resources: [
                {
                    title: "OpenShift Overview",
                    platform: "Red Hat Documentation",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 82,
                    description: "High-level introduction to OpenShift concepts and capabilities for new users."
                },
                {
                    title: "Kubernetes vs OpenShift",
                    platform: "Red Hat Blog",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 75,
                    description: "Comparison between vanilla Kubernetes and OpenShift's additional enterprise features."
                }
            ]
        },
        {
            id: 'low-confidence-experimental',
            keywords: ['experimental', 'beta', 'cutting edge', 'latest', 'unstable'],
            response: "For experimental or cutting-edge OpenShift features, I recommend checking the latest release notes and community discussions. These features may have limited documentation and could change between versions. Proceed with caution in production environments.",
            confidence: 59,
            resources: [
                {
                    title: "OpenShift Release Notes",
                    platform: "Red Hat Documentation",
                    product: "OpenShift Container Platform 4.6",
                    confidence: 62,
                    description: "Latest release notes and experimental features documentation."
                },
                {
                    title: "Community Discussions",
                    platform: "Red Hat Community",
                    product: "All products",
                    confidence: 56,
                    description: "Community forums and discussions about experimental OpenShift features and beta capabilities."
                }
            ]
        },
        {
            id: 'bleeding-edge-features',
            keywords: ['bleeding edge', 'alpha', 'preview', 'unstable', 'development', 'nightly', 'unreleased'],
            response: "Bleeding edge OpenShift features are highly experimental and not recommended for production use. These features are often in alpha or preview stages, may have significant bugs, and could be removed or changed without notice. Use only in isolated development environments.",
            confidence: 43,
            resources: [
                {
                    title: "OpenShift Development Builds",
                    platform: "Red Hat Developer",
                    product: "OpenShift Container Platform 4.x",
                    confidence: 46,
                    description: "Information about development builds and alpha features (use with extreme caution)."
                },
                {
                    title: "Community Alpha Testing",
                    platform: "Red Hat Community",
                    product: "All products",
                    confidence: 40,
                    description: "Community discussions about alpha features and development builds."
                }
            ]
        }
    ],

    // Default fallback response
    defaultResponse: {
        id: 'default-help',
        response: "I'd be happy to help you with Red Hat and OpenShift questions. I can assist with getting started, troubleshooting deployments, migration guidance, subscription management, and platform configuration. What specific area would you like to explore?",
        confidence: 70,
        resources: [
            {
                title: "Red Hat Customer Portal",
                platform: "Red Hat Support",
                product: "All products",
                confidence: 90,
                description: "Your central hub for Red Hat documentation, support cases, and product downloads."
            },
            {
                title: "OpenShift Documentation",
                platform: "Red Hat Documentation",
                product: "OpenShift Container Platform 4.x",
                confidence: 88,
                description: "Comprehensive documentation covering all aspects of OpenShift Container Platform."
            }
        ]
    },

    // Find matching response based on user input
    findResponse(userInput) {
        const input = userInput.toLowerCase();
        
        for (const response of this.responses) {
            const hasMatchingKeyword = response.keywords.some(keyword => 
                input.includes(keyword.toLowerCase())
            );
            
            if (hasMatchingKeyword) {
            return {
                ...response,
                // Use exact confidence scores for reliable testing
                confidence: response.confidence,
                resources: response.resources.map(resource => ({
                    ...resource,
                    confidence: resource.confidence
                }))
            };
            }
        }
        
        return {
            ...this.defaultResponse,
            confidence: this.defaultResponse.confidence,
            resources: this.defaultResponse.resources.map(resource => ({
                ...resource,
                confidence: resource.confidence
            }))
        };
    },


    // Get confidence color based on score
    getConfidenceColor(score) {
        if (score >= 85) return '#22c55e'; // Green
        if (score >= 75) return '#eab308'; // Yellow
        return '#ef4444'; // Red
    }
};
