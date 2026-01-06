import { ContentLayout } from "@/components/layout/ContentLayout";

const PrivacyPolicy = () => {
    return (
        <ContentLayout
            title="Privacy Policy"
            date="Last Updated: March 28, 2024"
        >
            <p>
                At WindowsUpdateBlog, we are committed to protecting your privacy. This policy explains how we handle, store, and protect your data when you use our platform.
            </p>

            <h2>1. Introduction</h2>
            <p>
                This Privacy Policy outlines our practices regarding the collection, use, and disclosure of information when you access or use our services. By using our site, you consent to the practices described in this policy.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
                We collect only the information necessary to provide you with the best experience:
            </p>
            <ul>
                <li><strong>Usage Data:</strong> We may collect anonymous metrics about how you interact with our site to improve performance.</li>
                <li><strong>Local Preferences:</strong> Your "My Feed" customization settings are stored locally on your device and are never transmitted to our servers.</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>
                We use the collected information for the following purposes:
            </p>
            <ul>
                <li>To personalize your experience on the site.</li>
                <li>To analyze sitewide trends and improve our content strategy.</li>
                <li>To maintain the security and integrity of our platform.</li>
            </ul>

            <h2>4. Cookies and Local Storage</h2>
            <p>
                We use local storage technology to save your personalization preferences. This ensures your settings are remembered between visits without tracking your browsing activity across other sites.
            </p>

            <h2>5. Contact Us</h2>
            <p>
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@windowsupdateblog.com">privacy@windowsupdateblog.com</a>.
            </p>
        </ContentLayout>
    );
};

export default PrivacyPolicy;
