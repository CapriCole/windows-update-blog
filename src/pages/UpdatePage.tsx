import { ContentLayout } from "@/components/layout/ContentLayout";
import { useParams, Navigate } from "react-router-dom";

// Mock data store for updates - normally this would come from an API or categories.ts extended
const updates = {
    "moment-5": {
        title: "Windows 11 Moment 5 Update Released",
        category: "Windows 11",
        date: "March 28, 2024",
        author: "Windows Team",
        tags: ["Microsoft", "Windows 11", "Feature Update", "Copilot"],
        content: (
            <>
                <p className="lead text-xl text-zinc-300">
                    Microsoft has officially started rolling out the ‘Moment 5’ update, bringing a wave of intelligent features and accessibility improvements to all Windows 11 users.
                </p>

                <h2>Smarter Interactions with Copilot</h2>
                <p>
                    The new update deeply integrates Copilot into the Windows experience. users can now ask Copilot to toggle system settings, such as "turn on battery saver" or "show available networks," reducing the need to navigate through complex menus.
                </p>
                <p>
                    Additionally, third-party plugin support has been expanded, allowing for richer interactions across your favorite applications directly from the Copilot sidebar.
                </p>

                <h2>Widgets Reimagined</h2>
                <p>
                    We’ve listened to user feedback and completely redesigned the Widgets board. The new layout offers more customization options, allowing you to disable the news feed entirely and focus on the tools that matter most to your productivity.
                </p>

                <h2>Accessibility First</h2>
                <p>
                    Voice Access has been supercharged with support for custom voice shortcuts. You can now create your own commands to automate repetitive tasks. Furthermore, Narrator now offers more natural-sounding voices and improved image description capabilities, making Windows more accessible than ever.
                </p>

                <blockquote>
                    "Our goal with Moment 5 is to make the PC an even more capable companion that adapts to your needs, not the other way around." — Panos Panay
                </blockquote>

                <h2>How to Get It</h2>
                <p>
                    The update is rolling out now via Windows Update. To check for it, go to <strong>Settings {'>'} Windows Update</strong> and click "Check for updates".
                </p>
            </>
        )
    },
    "outlook-jan-2026": {
        title: "New Outlook for Windows: Automated Transition Begins",
        category: "Outlook",
        date: "January 13, 2026",
        author: "Outlook Product Team",
        tags: ["Outlook", "Microsoft 365", "Feature Drop", "Office"],
        content: (
            <>
                <p className="lead text-xl text-zinc-300">
                    Microsoft has announced the next phase of the new Outlook for Windows rollout, focusing on Education and Enterprise environments with several key features being reintroduced to meet user demands.
                </p>

                <h2>PST File Import Support</h2>
                <p>
                    One of the most requested features for the new Outlook for Windows is finally here. Starting in January 2026, users can now import their historical calendars and contacts directly from PST files into their mailboxes. This bridge to legacy data ensures a smoother transition for long-time users of the classic Outlook desktop application.
                </p>

                <h2>Quick Parts: Faster Composition</h2>
                <p>
                    The popular "Quick Parts" feature makes its triumphant return. You can once again save and reuse blocks of text, from standard signatures to common project updates, significantly reducing the time spent drafting repetitive emails.
                </p>

                <h2>Education Sector Transition</h2>
                <p>
                    For Education (EDU) customers, January 2026 marks the beginning of the "opt-out" stage. The new Outlook experience will be enabled by default for all EDU tenants, though administrators and users will still have the ability to toggle back to the classic version as needed during this transition period.
                </p>

                <h2>Mobile Requirements Update</h2>
                <p>
                    To ensure the highest level of security and performance, Outlook for Android will now require Android 10.0 or later to receive ongoing updates. Users on older versions of Android will still be able to use the app but will no longer receive new features or security patches.
                </p>

                <blockquote>
                    "We are committed to bringing the best of classic Outlook into the modern age while maintaining the agility of a cloud-native application." — Microsoft Outlook Team
                </blockquote>

                <h2>Next Steps</h2>
                <p>
                    Users can try the new Outlook today by toggling the "Try the new Outlook" switch in the top right corner of their current desktop application.
                </p>
            </>
        )
    }
};

const UpdatePage = () => {
    const { id } = useParams();
    const update = updates[id as keyof typeof updates];

    if (!update) {
        // For demo purposes, if ID doesn't match, just show the moment-5 one or 404
        // Ideally: return <Navigate to="/404" />;
        // But let's default to moment-5 if the ID is just "current" or undefined for smoother dev
        if (id === "moment-5") return <ContentLayout {...update} subtitle={update.author}>{update.content}</ContentLayout>;
        return <Navigate to="/404" />;
    }

    return (
        <ContentLayout
            title={update.title}
            category={update.category}
            date={update.date}
            subtitle={update.author}
            tags={update.tags}
        >
            {update.content}
        </ContentLayout>
    );
};

export default UpdatePage;
