import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-copyright">
            © {new Date().getFullYear()} <strong>Harinee M D</strong>. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
