import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-5 w-5 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground text-xs font-bold">W</span>
              </div>
              <span className="font-semibold text-foreground">WindowsUpdateBlog</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Your trusted source (not affiliated with Microsoft) for the latest updates on Windows, Edge, and Office.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="font-medium text-foreground mb-3 text-sm">CATEGORIES</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/windows-11-updates" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Windows 11
                  </Link>
                </li>
                <li>
                  <Link to="/edge-updates" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Microsoft Edge
                  </Link>
                </li>
                <li>
                  <Link to="/office-365-updates" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Office 365
                  </Link>
                </li>
                <li>
                  <Link to="/outlook-updates" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Outlook
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-3 text-sm">LEGAL</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © 2025 WindowsUpdateBlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
