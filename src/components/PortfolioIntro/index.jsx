import React, { useEffect, useState } from "react";
import Main from "../../assets/main.png";
import './styles.scss';
import { useTranslation } from "react-i18next";
import Jobone from "./jobone.jsx";
import Jobtwo from "./jobtwo.jsx";
import JobThree from "./jobthree.jsx";
const PortfolioIntro = () => {
    const { t } = useTranslation();

    const [showPopup, setShowPopup] = useState(false);
    const [animate, setAnimate] = useState(false);
    const [job, setJob] = useState(1);


    useEffect(() => {
        if (showPopup) {
            // Bắt đầu scale-up
            setTimeout(() => setAnimate(true), 10); // Delay nhỏ để class transition được apply
        } else {
            // Reset lại
            setAnimate(false);
        }
    }, [showPopup]);

    const showModelAndSetJob = (job) => {
        setJob(job);
        setShowPopup(true);
    }

    return (
        <div className=" text-white py-12 px-12 mx-auto">
            <div className="text-center mb-6">

                <p className="text-lg">
                    Fullstack Developer | Dev Lead
                </p>
                <section>
                    <h2 className="text-2xl font-semibold text-yellow-400 mb-2">{t('home-body-skill')}</h2>
                    <ul className="list-disc list-inside">
                        <li>🧠 {t('home-body-skill-1')}</li>
                        <li>⚙️ ReactJS / Spring Boot / Kafka / PostgreSQL / Redis / MongoDB / Docker</li>
                        <li>🔐 Spring Security / JWT / WebSocket / RESTful API</li>
                        <li>📦 CI/CD: Jenkins, GitLab CI, Docker Compose</li>
                        <li>🧭 {t('home-body-skill-2')}</li>
                    </ul>
                </section>
            </div>
            <h2 className="text-2xl font-semibold text-yellow-300 mb-3">{t('home-body-content-1')}</h2>
            <div className="flex justify-between">
                <div className="flex-1 mr-4">
                    <h3 className="text-xl font-bold">{t('home-body-content-2')}</h3>
                    <p className="text-gray-300">
                        {t('home-body-content-3')}
                    </p>
                </div>
                <div className="flex-1 mx-4">
                    <h3 className="text-xl font-bold">{t('home-body-content-4')}</h3>
                    <p className="text-gray-300">
                        {t('home-body-content-5')}
                    </p>
                </div>
                <div className="flex-1 ml-4">
                    <h3 className="text-xl font-bold">{t('home-body-content-6')}</h3>
                    <p className="text-gray-300">
                        {t('home-body-content-7')}
                    </p>
                </div>
            </div>
            <div className="info-home flex items-center justify-between mt-6">
                <div className="info-home__item">
                    <div className="cursor-pointer" onClick={() => showModelAndSetJob(1)}>
                        <h3 className="text-xl font-bold text-blue-700">Dev Lead – Sicix (2024 - Now)</h3>
                        <ul className="list-disc list-inside">
                            <li>{t('home-body-content-8')}</li>
                            <li>{t('home-body-content-9')}</li>
                            <li>{t('home-body-content-10')}</li>
                        </ul>
                    </div>
                    <br />
                    <div className="cursor-pointer" onClick={() => showModelAndSetJob(2)}>
                        <h3 className="text-xl font-bold text-blue-700">Fullstack Developer – NGSC JSC (2022 - 2024)</h3>
                        <ul className="list-disc list-inside">
                            <li>{t('home-body-content-11')}</li>
                            <li>{t('home-body-content-12')}</li>
                            <li>{t('home-body-content-13')}</li>
                        </ul>
                    </div>
                    <br />
                    <div className="cursor-pointer" onClick={() => showModelAndSetJob(3)}>
                        <h3 className="text-xl font-bold text-blue-700">Frontend Developer – Media One (2021 - 2022)</h3>
                        <ul className="list-disc list-inside">
                            <li>{t('home-body-content-14')}</li>
                            <li>{t('home-body-content-15')}</li>

                        </ul>
                    </div>
                </div>
                <div className="info-home__img">
                    <img
                        src={Main} // Replace with your actual image path
                        alt="Header Image"
                        className="flash-light"
                    />
                </div>

            </div>
            <section>
                <h2 className="text-2xl font-semibold mb-2">{t('home-body-contact-1')}</h2>
                <ul>
                    <li>📧 Email: manhnguyen230598@gmail.com</li>
                    <li>📱 Phone: 0375 722 223</li>
                    <li>🌐 Facebook: <a className="text-blue-500" href="https://facebook.com/manh.professionel.5" target="_blank">manh.professionel.5</a></li>
                    <li>📍 {t('home-body-contact-2')}: I4 Vinsmart City, Tây Mỗ, Nam Từ Liêm, Hà Nội</li>
                </ul>
            </section>




            {/* Popup overlay */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center z-50 overflow-auto px-4 py-8 text-left">
                    <div
                        className={`bg-white rounded-xl p-6 max-w-3xl w-full shadow-lg relative transform transition-transform duration-300 ${animate ? "scale-100" : "scale-75"
                            }`}
                    >
                        {/* Close button */}
                        <button
                            onClick={() => setShowPopup(false)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-2xl font-bold"
                        >
                            &times;
                        </button>

                        {/* Popup content */}

                        {job === 1 && <Jobone />}
                        {job === 2 && <Jobtwo />}
                        {job === 3 && <JobThree />}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PortfolioIntro;
