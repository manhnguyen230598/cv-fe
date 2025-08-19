import React from "react";
import { useTranslation } from "react-i18next";
const Jobtwo = () => {
    const { t } = useTranslation();
    return (
        <>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                Sicix - DEV FULL STACK | LEAD
            </h2>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
                {t('home-popup-job2-1')}
            </h3>

            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job2-2')}</li>
                <li>{t('home-popup-job2-3')}</li>
                <li>{t('home-popup-job2-4')}</li>
                <li>{t('home-popup-job2-5')}</li>
                <li>{t('home-popup-job2-6')}</li>
                <li>{t('home-popup-job2-7')}</li>
                <li>{t('home-popup-job2-8')}</li>
            </ul>

            <h3 className="mt-6 text-lg font-medium text-gray-800 mb-2">
                {t('home-popup-job2-9')}
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job2-10')}</li>
                <li>{t('home-popup-job2-11')}</li>
                <li>{t('home-popup-job2-12')}</li>
                <li>{t('home-popup-job2-13')}</li>
            </ul>

        </>
    );
};

export default Jobtwo;
