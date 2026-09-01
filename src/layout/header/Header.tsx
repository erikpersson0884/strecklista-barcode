import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

import fallbackLogo from '@/assets/bird.png';
import settingsIcon from "@/assets/gear.png";
import logoutIcon from "@/assets/logout.png";

const Header: React.FC = () => {
    const [ groupAvatarUrl, setGroupAvatarUrl ] = React.useState<string>(fallbackLogo)
    const { logout, isAuthenticated, authenticatedAs } = useAuth();
    const [ username, setUsername] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!isAuthenticated || authenticatedAs === null) setUsername(null)
        else if ("displayName" in authenticatedAs) setUsername(authenticatedAs.displayName || "")
        else if ("nick" in authenticatedAs) setUsername(authenticatedAs.nick || "")
        else setUsername("")
    }, [authenticatedAs, isAuthenticated]);
    
    return (
        <header className="page-header">
                <Link to="/">
                    <img className= "logo" src={groupAvatarUrl} height={100} alt="logo" onError={(e) => e.currentTarget.src = fallbackLogo} />
                </Link>
                <div>
                    <h1>
                        <Link to="/">
                            Strecklista
                        </Link>
                    </h1>
                    <p className="sub-text">{username}</p>
                </div>
            
                { isAuthenticated &&
                    <>
                        <Link to="/settings" className="settings-link" title="Inställningar">
                            <button className="settings-button" title="Inställningar">
                                <img className="settings-icon" src={settingsIcon} alt="Settings" />
                            </button>
                        </Link>
                
                        <button className="logout-button" onClick={logout} title="Logga ut">
                            <img className="logout-icon" src={logoutIcon} alt="Logout" />
                        </button>
                    </>
                }
        </header>
    )
}

export default Header
