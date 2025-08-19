import React from 'react';
import { useTranslation } from 'react-i18next';
import './styles.scss';
import { MdOutlineLanguage } from "react-icons/md";
import { useEffect, useRef, useState } from 'react';
import { FaSignOutAlt } from "react-icons/fa";

function Layout({ children }) {
    const { i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const [language, setLanguage] = useState(i18n.language);
    const ref = useRef();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setLanguage(lng);
    };

    const logout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const getStyle = (lang) => ({
        backgroundColor: language === lang ? '#4c9cec' : 'transparent',
        color: language === lang ? 'white' : 'black',
    });

    return (
        <>
            <div className="layout">
                <header className="layout__header">
                    <div className="relative inline-block text-left" ref={ref}>
                        <button
                            onClick={() => setOpen(!open)}
                            className="text-2xl hover:text-blue-500"
                        >
                            <MdOutlineLanguage style={{ fontSize: '30px' }} className='text-yellow-400' />
                        </button>
                        <button
                            onClick={() => logout()}
                            className="text-2xl hover:text-blue-500"
                            title='Logout'
                        >
                            <FaSignOutAlt style={{ fontSize: '30px' }} className='text-yellow-400'/>
                        </button>
                        


                        {open && (
                            <div className="absolute right-0 mt-2 w-40 bg-white border border-blue-400 rounded shadow-md z-10">
                                <button
                                    onClick={() => changeLanguage('vi')}
                                    className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                                    style={getStyle('vi')}
                                >
                                    VN Tiếng Việt
                                </button>
                                <button
                                    onClick={() => changeLanguage('en')}
                                    className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                                    style={getStyle('en')}
                                >
                                    US English
                                </button>
                            </div>
                        )}
                    </div>
                </header>
                <main className="layout__main">
                    {children}
                </main>
            </div>
        </>
    );
} export default Layout;