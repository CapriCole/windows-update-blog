import { ContentLayout } from "@/components/layout/ContentLayout";

const TermsOfUse = () => {
    return (
        <ContentLayout
            title="Terms of Use"
            date="Last Updated: March 28, 2024"
        >
            <p>
                Please read these Terms of Use carefully before using WindowsUpdateBlog. By accessing or using our website, you agree to be bound by these terms.
            </p>

            <h2>1. Agreement to Terms</h2>
            <p>
                By accessing this website, you agree to abide by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this site.
            </p>

            <h2>2. Content Disclaimer</h2>
            <p>
                All content provided on WindowsUpdateBlog is for informational purposes only. We are an independent publication and are not affiliated with, endorsed by, or sponsored by Microsoft Corporation. While we strive for accuracy, we make no warranties regarding the completeness, reliability, or accuracy of this information.
            </p>

            <h2>3. User Conduct</h2>
            <p>
                Users agree not to use the website for any unlawful purpose or any purpose prohibited by these terms. Prohibited actions include:
            </p>
            <ul>
                <li>Posting spam or malicious content in community discussions.</li>
                <li>Harassing or impersonating other users.</li>
                <li>Attempting to compromise the security of the website.</li>
            </ul>
            <p>We reserve the right to remove content or suspend users who violate these guidelines.</p>

            <h2>4. Intellectual Property</h2>
            <p>
                The content, layout, and design of this website are the property of WindowsUpdateBlog. "Microsoft", "Windows", "Office 365", and "Edge" are trademarks of Microsoft Corporation. Their use here is for descriptive purposes only.
            </p>

            <h2>5. Limitation of Liability</h2>
            <p>
                In no event shall WindowsUpdateBlog be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website.
            </p>
        </ContentLayout>
    );
};

export default TermsOfUse;
