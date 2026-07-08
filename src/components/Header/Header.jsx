import "./Header.css";
import { Home, Phone, Mail } from "lucide-react";

const Header = () => {
  return (
    <header className="header">
      <div className="item brand">
        <Home className="icon" />
        <nav>Cambridge Rentals</nav>
      </div>
      <div className="item contact">
        <Phone className="icon" />
        <nav>(234) 8039-4103-66</nav>
      </div>
      <div className="item contact">
        <Mail className="icon" />
        <nav>cambridge.eucation@gemail.com</nav>
      </div>
    </header>
  );
};

export default Header;
