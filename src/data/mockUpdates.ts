import { UpdateSeverity } from "@/config/categories";

export interface UpdateItem {
    id: string;
    title: string;
    date: string;
    category: "windows11" | "edge" | "office365" | "security" | "outlook";
    severity: UpdateSeverity;
    link: string;
}

export const MOCK_UPDATES: UpdateItem[] = [
    // Windows 11 Updates (15 items)
    {
        id: "w11-1",
        title: "Windows 11 Moment 5 Update Released",
        date: "2024-04-15",
        category: "windows11",
        severity: "feature",
        link: "/update/moment-5"
    },
    {
        id: "w11-2",
        title: "KB5036893: Cumulative Update for Windows 11",
        date: "2024-04-09",
        category: "windows11",
        severity: "important",
        link: "#"
    },
    {
        id: "w11-3",
        title: "Critical Security Patch for Windows 11 22H2",
        date: "2024-04-05",
        category: "windows11",
        severity: "critical",
        link: "#"
    },
    {
        id: "w11-4",
        title: "Windows 11 Build 22631.3447 Preview",
        date: "2024-04-02",
        category: "windows11",
        severity: "informational",
        link: "#"
    },
    {
        id: "w11-5",
        title: "New Copilot Features Rolling Out",
        date: "2024-03-28",
        category: "windows11",
        severity: "feature",
        link: "#"
    },
    {
        id: "w11-6",
        title: "Windows 11 File Explorer Performance Update",
        date: "2024-03-25",
        category: "windows11",
        severity: "important",
        link: "#"
    },
    {
        id: "w11-7",
        title: "Snap Layouts Enhancement Available",
        date: "2024-03-20",
        category: "windows11",
        severity: "feature",
        link: "#"
    },
    {
        id: "w11-8",
        title: "KB5035942: March Security Update",
        date: "2024-03-12",
        category: "windows11",
        severity: "critical",
        link: "#"
    },
    {
        id: "w11-9",
        title: "Windows 11 Widgets Board Redesign",
        date: "2024-03-08",
        category: "windows11",
        severity: "feature",
        link: "#"
    },
    {
        id: "w11-10",
        title: "Taskbar Improvements in Latest Build",
        date: "2024-03-01",
        category: "windows11",
        severity: "informational",
        link: "#"
    },
    {
        id: "w11-11",
        title: "Windows 11 Voice Access Update",
        date: "2024-02-28",
        category: "windows11",
        severity: "important",
        link: "#"
    },
    {
        id: "w11-12",
        title: "Dynamic Lighting Support Expanded",
        date: "2024-02-22",
        category: "windows11",
        severity: "feature",
        link: "#"
    },
    {
        id: "w11-13",
        title: "Windows 11 23H2 General Availability",
        date: "2024-02-15",
        category: "windows11",
        severity: "important",
        link: "#"
    },
    {
        id: "w11-14",
        title: "Settings App Redesign Preview",
        date: "2024-02-10",
        category: "windows11",
        severity: "informational",
        link: "#"
    },
    {
        id: "w11-15",
        title: "Windows Backup App Enhancements",
        date: "2024-02-05",
        category: "windows11",
        severity: "feature",
        link: "#"
    },

    // Microsoft Edge Updates (12 items)
    {
        id: "edge-1",
        title: "Edge 123: PDF & Security Boost",
        date: "2024-04-10",
        category: "edge",
        severity: "important",
        link: "#"
    },
    {
        id: "edge-2",
        title: "Critical Zero-Day Vulnerability Patched",
        date: "2024-04-08",
        category: "edge",
        severity: "critical",
        link: "#"
    },
    {
        id: "edge-3",
        title: "Edge Copilot Sidebar Updates",
        date: "2024-04-03",
        category: "edge",
        severity: "feature",
        link: "#"
    },
    {
        id: "edge-4",
        title: "Vertical Tabs Performance Improvements",
        date: "2024-03-29",
        category: "edge",
        severity: "informational",
        link: "#"
    },
    {
        id: "edge-5",
        title: "Edge 122 Stable Release",
        date: "2024-03-21",
        category: "edge",
        severity: "important",
        link: "#"
    },
    {
        id: "edge-6",
        title: "Enhanced Tracking Prevention v3",
        date: "2024-03-15",
        category: "edge",
        severity: "feature",
        link: "#"
    },
    {
        id: "edge-7",
        title: "Edge Workspaces Collaboration Features",
        date: "2024-03-10",
        category: "edge",
        severity: "feature",
        link: "#"
    },
    {
        id: "edge-8",
        title: "Security Update for Edge WebView2",
        date: "2024-03-05",
        category: "edge",
        severity: "critical",
        link: "#"
    },
    {
        id: "edge-9",
        title: "Edge Dev Channel Build 124",
        date: "2024-02-28",
        category: "edge",
        severity: "informational",
        link: "#"
    },
    {
        id: "edge-10",
        title: "Shopping Features Enhancement",
        date: "2024-02-20",
        category: "edge",
        severity: "feature",
        link: "#"
    },
    {
        id: "edge-11",
        title: "Edge Password Manager Update",
        date: "2024-02-12",
        category: "edge",
        severity: "important",
        link: "#"
    },
    {
        id: "edge-12",
        title: "Chromium 122 Engine Update",
        date: "2024-02-08",
        category: "edge",
        severity: "important",
        link: "#"
    },

    // Office 365 Updates (10 items)
    {
        id: "o365-1",
        title: "Microsoft 365 Copilot Expansion",
        date: "2024-04-12",
        category: "office365",
        severity: "feature",
        link: "#"
    },
    {
        id: "o365-2",
        title: "Excel Python Integration Now Available",
        date: "2024-04-06",
        category: "office365",
        severity: "feature",
        link: "#"
    },
    {
        id: "o365-3",
        title: "Teams Premium Features Update",
        date: "2024-03-30",
        category: "office365",
        severity: "important",
        link: "#"
    },
    {
        id: "o365-4",
        title: "Outlook Mobile AI Features",
        date: "2024-03-24",
        category: "office365",
        severity: "feature",
        link: "#"
    },
    {
        id: "o365-5",
        title: "Office LTSC 2024 Preview",
        date: "2024-03-18",
        category: "office365",
        severity: "informational",
        link: "#"
    },
    {
        id: "o365-6",
        title: "PowerPoint Designer AI Enhancements",
        date: "2024-03-11",
        category: "office365",
        severity: "feature",
        link: "#"
    },
    {
        id: "o365-7",
        title: "Word Real-Time Collaboration Update",
        date: "2024-03-04",
        category: "office365",
        severity: "important",
        link: "#"
    },
    {
        id: "o365-8",
        title: "OneDrive Storage Optimization",
        date: "2024-02-26",
        category: "office365",
        severity: "informational",
        link: "#"
    },
    {
        id: "o365-9",
        title: "Microsoft Loop General Availability",
        date: "2024-02-18",
        category: "office365",
        severity: "feature",
        link: "#"
    },
    {
        id: "o365-10",
        title: "SharePoint Syntax Highlighting",
        date: "2024-02-10",
        category: "office365",
        severity: "feature",
        link: "#"
    },

    // Outlook Updates (8 items)
    {
        id: "out-1",
        title: "New Outlook for Windows: Automated Transition Begins",
        date: "2026-01-13",
        category: "outlook",
        severity: "feature",
        link: "/update/outlook-jan-2026"
    },
    {
        id: "out-2",
        title: "Outlook Mobile: New AI-Powered Inbox Search",
        date: "2026-01-08",
        category: "outlook",
        severity: "feature",
        link: "#"
    },
    {
        id: "out-3",
        title: "PST File Import Support: Full Rollout",
        date: "2026-01-05",
        category: "outlook",
        severity: "feature",
        link: "/update/outlook-jan-2026"
    },
    {
        id: "out-4",
        title: "Quick Parts Return after User Feedback",
        date: "2025-12-28",
        category: "outlook",
        severity: "feature",
        link: "/update/outlook-jan-2026"
    },
    {
        id: "out-5",
        title: "Outlook for Android: Android 10 Required",
        date: "2025-12-20",
        category: "outlook",
        severity: "important",
        link: "/update/outlook-jan-2026"
    },
    {
        id: "out-6",
        title: "Outlook Desktop: Simplified Navigation Bar",
        date: "2025-11-15",
        category: "outlook",
        severity: "informational",
        link: "#"
    },
    {
        id: "out-7",
        title: "Outlook Web: New 'Draft with Copilot' Experience",
        date: "2025-11-02",
        category: "outlook",
        severity: "feature",
        link: "#"
    },
    {
        id: "out-8",
        title: "Important: Outlook for Android Legacy Support Ending",
        date: "2025-10-25",
        category: "outlook",
        severity: "important",
        link: "/update/outlook-jan-2026"
    },
    {
        id: "out-9",
        title: "Outlook Desktop: Enhanced Image Alt-Text IA",
        date: "2025-10-12",
        category: "outlook",
        severity: "informational",
        link: "#"
    },
    {
        id: "out-10",
        title: "New Outlook: Multi-Account Performance Boost",
        date: "2025-09-28",
        category: "outlook",
        severity: "important",
        link: "#"
    },
    {
        id: "out-11",
        title: "Outlook Web: Advanced Search Filters Rollout",
        date: "2025-09-15",
        category: "outlook",
        severity: "feature",
        link: "#"
    },
    {
        id: "out-12",
        title: "Outlook Mobile: Customizable Swipe Actions",
        date: "2025-08-30",
        category: "outlook",
        severity: "informational",
        link: "#"
    },

    // Security Updates (13 items)
    {
        id: "sec-1",
        title: "April 2024 Patch Tuesday",
        date: "2024-04-09",
        category: "security",
        severity: "critical",
        link: "#"
    },
    {
        id: "sec-2",
        title: "Zero-Day Exploit CVE-2024-21412 Fixed",
        date: "2024-04-07",
        category: "security",
        severity: "critical",
        link: "#"
    },
    {
        id: "sec-3",
        title: "Defender Antimalware Platform Update",
        date: "2024-04-01",
        category: "security",
        severity: "important",
        link: "#"
    },
    {
        id: "sec-4",
        title: "Windows Security Intelligence Update",
        date: "2024-03-27",
        category: "security",
        severity: "informational",
        link: "#"
    },
    {
        id: "sec-5",
        title: "March 2024 Security Updates",
        date: "2024-03-12",
        category: "security",
        severity: "critical",
        link: "#"
    },
    {
        id: "sec-6",
        title: "BitLocker Encryption Enhancement",
        date: "2024-03-06",
        category: "security",
        severity: "important",
        link: "#"
    },
    {
        id: "sec-7",
        title: "Windows Firewall Rule Updates",
        date: "2024-02-29",
        category: "security",
        severity: "important",
        link: "#"
    },
    {
        id: "sec-8",
        title: "Credential Guard Improvements",
        date: "2024-02-22",
        category: "security",
        severity: "feature",
        link: "#"
    },
    {
        id: "sec-9",
        title: "February Patch Tuesday Rollup",
        date: "2024-02-13",
        category: "security",
        severity: "critical",
        link: "#"
    },
    {
        id: "sec-10",
        title: "Microsoft Defender for Endpoint Update",
        date: "2024-02-08",
        category: "security",
        severity: "important",
        link: "#"
    },
    {
        id: "sec-11",
        title: "Windows Hello Biometric Update",
        date: "2024-02-01",
        category: "security",
        severity: "feature",
        link: "#"
    },
    {
        id: "sec-12",
        title: "SmartScreen Filter Enhancement",
        date: "2024-01-25",
        category: "security",
        severity: "important",
        link: "#"
    },
    {
        id: "sec-13",
        title: "Security Baseline for Windows 11 23H2",
        date: "2024-01-18",
        category: "security",
        severity: "informational",
        link: "#"
    }
];

// Helper function to get updates by category
export const getUpdatesByCategory = (category: string) => {
    return MOCK_UPDATES.filter(update => update.category === category);
};

// Helper function to get all updates sorted by date
export const getAllUpdatesSorted = () => {
    return [...MOCK_UPDATES].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// Helper function to format date
export const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};
