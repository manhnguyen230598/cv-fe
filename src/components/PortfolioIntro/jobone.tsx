import React from "react";
import './styles.scss';
import { useTranslation } from "react-i18next";
const Jobone = () => {
    const { t } = useTranslation();
    return (
        <>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                Sicix - Lead
            </h2>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
                {t('home-popup-job1-1')}
            </h3>

            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job1-2')}</li>
                <li>{t('home-popup-job1-3')}</li>
                <li>{t('home-popup-job1-4')}</li>
                <li>{t('home-popup-job1-5')}</li>
                <li>{t('home-popup-job1-6')}</li>
                <li>{t('home-popup-job1-7')}</li>
                <li>{t('home-popup-job1-8')}</li>
                <li>{t('home-popup-job1-9')}</li>
                <li>{t('home-popup-job1-10')}</li>
            </ul>

            <h3 className="mt-6 text-lg font-medium text-gray-800 mb-2">
                {t('home-popup-job1-11')}
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job1-12')}</li>
                <li>{t('home-popup-job1-13')}</li>
                <li>{t('home-popup-job1-14')}</li>
                <li>{t('home-popup-job1-15')}</li>
                <li>{t('home-popup-job1-16')}</li>
                <li>{t('home-popup-job1-17')}</li>
                <li>{t('home-popup-job1-18')}</li>
            </ul>

        </>
    );
};

export default Jobone;
