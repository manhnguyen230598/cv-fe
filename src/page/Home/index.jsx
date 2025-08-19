import React from 'react';
import './styles.scss';
import Snow from '../../components/snow';
import { useTranslation } from 'react-i18next';
import ImgHome from "../../assets/home.jpg";
import PortfolioIntro from "../../components/PortfolioIntro";

function Home() {

    const { t , i18n } = useTranslation();

    const fileName = i18n.language === 'vi' ? 'cv-vn.pdf' : 'cv-en.pdf';

    return (
        <>
            <Snow />
            <div className="marquee-box">
                <p className="marquee-content text-yellow-400 font-bold text-3xl">
                    {t('home-introduce')}
                </p>
            </div>
            <div className='home__header'>
                <div className='home__header__content flex justify-between items-center'>
                    <div className='home__header__content__left text-white p-6 space-y-6'>
                        <div className="text-yellow-400 text-lg font-semibold">
                            ⭐⭐⭐⭐⭐
                        </div>

                        <p className="text-3xl font-bold leading-snug">
                            {t('home-header-title-1')}<br /> {t('home-header-title-2')} 🔥
                        </p>

                        <p className="text-base leading-relaxed text-gray-200">
                            {t('home-header-content-1')}
                            <br />{t('home-header-content-2')} <span className="font-semibold text-white">React</span>
                            <br />{t('home-header-content-3')} <span className="font-semibold text-white">React + Spring Boot</span>
                            <br /><br />
                            {t('home-header-content-4')} <span className="font-semibold">Microservices</span>,
                            {t('home-header-content-5')} <span className="font-semibold">Kafka, Docker, Kubernetes (K8s)</span> {t('home-header-content-6')} CI/CD pipelines.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href={`/${fileName}`}
                                target="_blank"
                                className="px-5 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800 transition"
                            >
                                📄 {t('home-header-content-7')}
                            </a>
                            <a
                                href="http://27.118.22.10/"
                                className="px-5 py-2 bg-yellow-400 text-black font-semibold rounded-lg shadow hover:bg-yellow-300 transition"
                                onClick={() => alert(t('TK: admin , MK: Admin@123 -- Lưu ý: Đây môi trường test và đã có khách hàng thật nên không thêm sửa dữ liệu!'))}
                                target="_blank"
                            >
                                🔍 {t('home-header-content-8')}
                            </a>
                        </div>

                        <div className="text-sm text-gray-300 space-y-1">
                            <p>👥 {t('home-header-content-9')}</p>
                            <p>🚀 {t('home-header-content-10')}</p>
                            <p>💬 {t('home-header-content-11')}</p>
                        </div>
                    </div>
                    <div className='home__header__content__right'>
                        <img
                            src={ImgHome} // Replace with your actual image path
                            alt="Header Image"
                            className="w-full h-auto rounded-lg shadow-lg flash-light"
                        />
                    </div>
                    {/* <h1 className='home__header__title'>{t('home-title')}</h1> */}

                </div>
                <PortfolioIntro />
            </div>
            
        </>
    );
}
export default Home;