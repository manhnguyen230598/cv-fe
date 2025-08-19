import React, { useState } from 'react';
import './styles.scss';
import { useTranslation } from 'react-i18next';
import { userApi } from '../../api/userApi';


function Login() {
    const { t } = useTranslation();

    const [user, setUser] = useState({
        username: '',
        password: ''
    });

    const handleChange = (value, name) => {
        setUser({
            ...user,
            [name]: value
        });
    }

    const login = () => {
        userApi.login(user)
            .then(res => {
                console.log(res);
                if (res) {
                    localStorage.setItem('token', res.accessToken);
                    window.location.href = '/home';
                } 
            })
            .catch(err => {
                console.error(err);
                alert(err.response?.data?.message || t('login-error'));
            });
    }


    return (

        <div className="login">
            {/* <h1>{t('welcome')}</h1>/ */}
            <div className="login__left">
                <div>
                    <p><strong>Web Developer | Frontend & Backend</strong></p>
                    <p>📍 Hà Nội, Việt Nam</p>
                    <br />

                    <p>
                        {t('login-content-1')}
                    </p>
                    <p>
                        {t('login-content-2')}
                    </p>
                    <br />
                    <img src="/layout.jpg" alt="" className="m-auto" />

                </div>
            </div>
            <div className="login__right">
                <div>
                    <div className='mb-2'>
                        <h2 className='font-bold text-2xl'>{t('login-introduce-1')} Nguyễn Duy Mạnh</h2>
                        <span>{t('login-introduce-2')}</span>
                    </div>

                    <div className="login__right__form">
                        <input type="text" placeholder={t('login-username')} onChange={(e) => handleChange(e.target.value, "username")} />
                        <input type="password" placeholder={t('login-password')} onChange={(e) => handleChange(e.target.value, "password")} />
                        <button onClick={() => login()}>{t('login-btn')}</button>
                    </div>

                </div>
            </div>
        </div>
    );
}
export default Login;