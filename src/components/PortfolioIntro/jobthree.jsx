import React from "react";
import { useTranslation } from "react-i18next";
const Jobthree = () => {
    const { t } = useTranslation();
    return (
        <>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                Mediaone - DEV FE
            </h2>

            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job3-1')}</li>
                <li>{t('home-popup-job3-2')}</li>
                <li>{t('home-popup-job3-3')}</li>
                <li>{t('home-popup-job3-4')}</li>
            </ul>

            <h3 className="mt-6 text-lg font-medium text-gray-800 mb-2">
                {t('home-popup-job3-5')}
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm leading-relaxed">
                <li>{t('home-popup-job3-6')}</li>
            </ul>

        </>
    );
};

export default Jobthree;
