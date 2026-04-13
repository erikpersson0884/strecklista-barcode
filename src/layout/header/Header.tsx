import React from 'react';
import './Header.css';

import fallbackLogo from '@/assets/bird.png';

const Header: React.FC = () => {
    const [ groupAvatarUrl, setGroupAvatarUrl ] = React.useState<string>(fallbackLogo)
    
    return (
        <header className="page-header">
                <img className= "logo" src={groupAvatarUrl} height={100} alt="logo" onError={(e) => e.currentTarget.src = fallbackLogo} />
                <h1>Strecklista</h1>
        </header>
    )
}

export default Header
