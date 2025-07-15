import React, { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import Profile from '../components/Proffile';
import { useTranslation } from 'react-i18next';
import { fetchAuthenticatedUser } from '../services/usersService';
import { User } from '@eventix/shared';
import { useAuth } from '../context/AuthContext';

function NavBar() {
    const { t }: { t: (key: string) => string } = useTranslation();
    const UserIcon = FaUserCircle as React.FC;
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const { user } = useAuth();

    // const [user, setUser] = useState<User | null>(null);
    // useEffect(() => {
    //     fetchAuthenticatedUser().then((fetchedUser) => {
    //         setUser(fetchedUser);
    //         console.log("user.role: ",user);
    //     }).catch((err) => {
    //         console.error('Failed to fetch user:', err);
    //     });
    // },[]);

    return (
        <>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 16px',
                backgroundColor: '#282c34',
                color: 'white'
            }}>
                <nav style={{ display: 'flex', gap: '20px' }}>
                    <StyledLink to="/home">{t("NavBar.Home_Button")}</StyledLink>
                    {user?.role === 'administrator' &&
                        (<>
                            <StyledLink to="/Analytics">{t("NavBar.Analytics_Button")}</StyledLink>
                            <StyledLink to="/user_management">{t("NavBar.User_Management_Button")}</StyledLink>
                        </>)
                    }
                    <StyledLink to="/events">{t("NavBar.Events_Button")}</StyledLink>
                    <StyledLink to="/Shabbat">{t("NavBar.Shabbat_Button")}</StyledLink>
                    <StyledLink to="/meals">{t("NavBar.Meals_Button")}</StyledLink>
                </nav>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button
                        data-tooltip-id="profile-tooltip"
                        data-tooltip-content="Go to Profile"
                        onClick={() => setIsProfileOpen(true)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '1.8em',
                            color: 'white',
                            padding: 0
                        }}
                    >
                        {profileImage ? (
                            <img
                                src={profileImage}
                                alt="Profile"
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    border: '2px solid white'
                                }}
                            />
                        ) : (
                            <UserIcon />
                        )}
                    </button>
                    <Tooltip id="profile-tooltip" place="bottom" />
                </div>
            </header>

            {isProfileOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    right: 0,
                    width: '400px',
                    height: '100%',
                    backgroundColor: 'white',
                    boxShadow: '-2px 0 5px rgba(0,0,0,0.3)',
                    zIndex: 1000,
                    overflowY: 'auto',
                    transition: 'transform 0.3s ease-in-out'
                }}>
                    <button
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            fontSize: '1.5em',
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        ✕
                    </button>
                    <Profile embedded={true} onImageChange={setProfileImage} />
                </div>
            )}
        </>
    );
}

const StyledLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link
        to={to}
        style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            padding: '6px 12px',
            borderRadius: '4px',
            transition: 'background-color 0.2s',
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#3c4049')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
    >
        {children}
    </Link>
);

export default NavBar;
