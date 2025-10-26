import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Creator from './Ranking/Creators';
import RankingPosts from './Ranking/Posts';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { useTranslation } from 'react-i18next';

const RankingPage = () => {
    const [activeTab, setActiveTab] = useState('Post');
    const [activeTimeFilter, setActiveTimeFilter] = useState('Daily');
    const [activeTagFilter, setActiveTagFilter] = useState('all');
    const { t } = useTranslation();

    const tabs = [
        { id: 'Post', label: t('rankingPage.tabs.post') },
        { id: 'Creator', label: t('rankingPage.tabs.creator') },
    ];
    const timeFilters = [
        { id: 'Daily', label: t('rankingPage.time.daily') },
        { id: 'Weekly', label: t('rankingPage.time.weekly') },
        { id: 'Monthly', label: t('rankingPage.time.monthly') },
        { id: 'AllTime', label: t('rankingPage.time.allTime') },
    ];
    
    const tagFilters = [
        { id: 'all', label: 'すべて' },
        { id: 'サンプル', label: 'サンプル' },
        { id: '素人', label: '素人' },
        { id: '個人撮影', label: '個人撮影' },
        { id: '巨乳', label: '巨乳' },
        { id: '美少女', label: '美少女' },
        { id: '人妻', label: '人妻' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* ---------------- Header Tabs ---------------- */}
            <div className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-center space-x-8">
                        {tabs.map((tab) => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                whileTap={{ scale: 0.95 }}
                                className={`relative text-base sm:text-lg font-bold transition-all pb-2 ${
                                    activeTab === tab.id 
                                        ? 'bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent' 
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                {tab.label}
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full"
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ---------------- Time Filter Tabs ---------------- */}
            <div className="bg-white border-b border-gray-100 sticky top-14 z-40 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-center space-x-2 overflow-x-auto">
                        {timeFilters.map((filter, index) => (
                            <motion.button
                                key={filter.id}
                                onClick={() => setActiveTimeFilter(filter.id)}
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${
                                    activeTimeFilter === filter.id
                                        ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg shadow-pink-200'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {filter.label}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ---------------- Tag Filter Tabs ---------------- */}
            <div className="bg-white border-b border-gray-100 sticky top-28 z-30 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-3">
                    <div className="flex items-center space-x-2 overflow-x-auto">
                        {tagFilters.map((filter, index) => (
                            <motion.button
                                key={filter.id}
                                onClick={() => setActiveTagFilter(filter.id)}
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                                    activeTagFilter === filter.id
                                        ? 'bg-pink-100 text-pink-600 border-2 border-pink-400'
                                        : 'bg-white text-gray-600 border border-gray-300 hover:border-pink-300'
                                }`}
                            >
                                {filter.label}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ---------------- Tab Content ---------------- */}
            <div className="pt-0">
                {activeTab === 'Post' && (
                    <div className="max-w-6xl mx-auto px-2 sm:px-4 pt-4">
                        <RankingPosts activeTimeFilter={activeTimeFilter} activeTagFilter={activeTagFilter} />
                    </div>
                )}
                {activeTab === 'Creator' && (
                    <div className="max-w-6xl mx-auto px-2 sm:px-4 pt-4">
                        <Creator activeTimeFilter={activeTimeFilter} />
                    </div>
                )}
            </div>

            {/* ---------------- Bottom Navigation ---------------- */}
            <BottomNavigationWithCreator active="ranking" />
        </div>
    );
};

export default RankingPage;
