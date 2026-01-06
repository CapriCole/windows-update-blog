export type CategoryId = 'windows11' | 'edge' | 'office365' | 'security' | 'outlook';

export type UpdateSeverity = 'critical' | 'important' | 'feature' | 'informational';

export interface CategoryConfig {
    id: CategoryId;
    title: string;
    subtitle: string;
    theme: {
        gradient: string;
        accent: string;
        heroVariant: 'geometric' | 'waves' | 'soft' | 'restrained';
    };
    featuredUpdate: {
        date: string;
        title: string;
        summary: string;
        highlights: string[];
        severity: UpdateSeverity;
        link: string;
    };
}

export const categories: Record<CategoryId, CategoryConfig> = {
    windows11: {
        id: 'windows11',
        title: 'Windows 11 Updates',
        subtitle: 'Latest News and Updates for Windows 11',
        theme: {
            gradient: 'from-blue-400 to-blue-600',
            accent: 'blue',
            heroVariant: 'geometric',
        },
        featuredUpdate: {
            date: 'March 28, 2024',
            title: 'Windows 11 Moment 5 Update Released',
            summary: "Microsoft has officially started rolling out the 'Moment 5' update, bringing a wave of intelligent features and accessibility improvements to all Windows 11 users.",
            highlights: [
                'Smarter interactions with Copilot',
                'Widgets board reimagined',
                'Voice Access supercharged',
                'Generative Erase in Photos',
            ],
            severity: 'feature',
            link: '/update/moment-5'
        },
    },
    edge: {
        id: 'edge',
        title: 'Microsoft Edge Updates',
        subtitle: 'Latest News and Updates for Microsoft Edge',
        theme: {
            gradient: 'from-teal-400 to-emerald-600',
            accent: 'teal',
            heroVariant: 'waves',
        },
        featuredUpdate: {
            date: 'April 2, 2024',
            title: 'Critical Security Update for Edge Browser',
            summary: 'This update addresses important security vulnerabilities and improves overall browser stability and performance.',
            highlights: [
                'Chromium security patches applied',
                'Performance optimization for vertical tabs',
                'Enhanced tracking prevention features',
            ],
            severity: 'important',
            link: '#'
        },
    },
    office365: {
        id: 'office365',
        title: 'Office 365 Updates',
        subtitle: 'Latest News and Updates for Office 365',
        theme: {
            gradient: 'from-blue-500 to-purple-600',
            accent: 'purple',
            heroVariant: 'soft',
        },
        featuredUpdate: {
            date: 'March 15, 2024',
            title: 'Office LTSC 2025 Now Available',
            summary: 'A new long-term servicing channel release designed for regulated devices and scenarios where internet connectivity is limited.',
            highlights: [
                'Five years of support commitments',
                'New accessibility features in Excel',
                'Performance improvements in Outlook',
            ],
            severity: 'feature',
            link: '#'
        },
    },
    outlook: {
        id: 'outlook',
        title: 'Outlook Updates',
        subtitle: 'Latest News and Updates for Microsoft Outlook',
        theme: {
            gradient: 'from-sky-500 to-indigo-600',
            accent: 'sky',
            heroVariant: 'waves',
        },
        featuredUpdate: {
            date: 'January 13, 2026',
            title: 'New Outlook for Windows: Automated Transition Begins',
            summary: 'Microsoft has announced the next phase of the new Outlook for Windows rollout, focusing on Education and Enterprise environments with several key feature reintroduced.',
            highlights: [
                'PST file import support now available',
                'Quick Parts text blocks re-added',
                'Opt-out stage for Education customers',
                'Android 10+ requirement for mobile'
            ],
            severity: 'feature',
            link: '/update/outlook-jan-2026'
        },
    },
    security: {
        id: 'security',
        title: 'Security Updates',
        subtitle: 'Latest News and Updates for Security',
        theme: {
            gradient: 'from-slate-700 to-slate-900',
            accent: 'slate',
            heroVariant: 'restrained',
        },
        featuredUpdate: {
            date: "April 9, 2024",
            title: "April Patch Tuesday",
            summary: "Security updates for Windows 10, 11, and Server. Addresses 147 vulnerabilities including 3 zero-days.",
            highlights: [
                "Zero-day exploit fixes",
                "Kernel security patches",
                "Authentication updates",
                "Remote code execution fixes"
            ],
            severity: "critical",
            link: '#'
        },
    },
};
