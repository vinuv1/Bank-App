import {
    LayoutDashboard,
    Wallet,
    ArrowLeftRight,
    History,
    FileText,
    Settings,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'accounts', label: 'My Accounts', icon: Wallet },
    { id: 'transfers', label: 'Transfer Money', icon: ArrowLeftRight },
    { id: 'transactions', label: 'Transactions', icon: History },
    { id: 'statements', label: 'Statements', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
];

function Sidebar({ activeItem = 'dashboard', onSelect }) {
    return (
        <aside className="sidebar" aria-label="Main Navigation">
            <div className="sidebar-brand">
                <img
                    src="/GreenBankLogo.webp"
                    alt="GreenBank — Smart Banking. Greener Future."
                    className="sidebar-logo-img"
                />
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeItem === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`sidebar-link ${isActive ? 'active' : ''}`}
                            onClick={() => onSelect?.(item.id)}
                        >
                            <Icon size={18} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;