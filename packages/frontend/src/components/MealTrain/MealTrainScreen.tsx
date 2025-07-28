import React, { useEffect, useState } from 'react';
import MealTrainCard from './MealTrainCard';
import { useTranslation } from 'react-i18next';
import { MealTrainService } from '../../services/mealTrainService';
import { MealTrainWithRole } from '@eventix/shared';
import { useNavigate } from 'react-router-dom';

function MealTrainScreen() {
  const { t }: { t: (key: string) => string } = useTranslation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'admin' | 'volunteer'>('all');
  const [mealTrains, setMealTrains] = useState<MealTrainWithRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadMealTrains = async () => {
      setLoading(true);
      try {
        const trains = await MealTrainService.getMyMealTrains();
        setMealTrains(trains);
      } catch (err: any) {
        console.error(err);
        setError(t('MyMealTrain.error_loading_mealTrain'));
      } finally {
        setLoading(false);
      }
    };
    loadMealTrains();
  }, []);

  const filteredTrains = mealTrains
    .filter((train) =>
      train.name?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((train) =>
      filter === 'all' ? true : train.role === filter
    );

  return (
    <div dir="rtl" className="bg-[#f8f9fa] min-h-screen">
      <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center z-50">
        <h1 className="text-xl font-semibold text-gray-800">{t('MyMealTrain.my_meal_trains')}</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold"
        onClick={() => navigate(`/meal-trains/createMealtrain`)}
        >
          {t('MyMealTrain.create_meal_train')}
        </button>
      </div>

      <div className="max-w-xl mx-auto p-4 pb-20">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('MyMealTrain.search_placeholder')}
          className="w-full mb-4 px-3 py-2 border rounded-md text-sm"
        />

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-4 flex overflow-hidden">
          {['all', 'admin', 'volunteer', 'viewer'].map((tab) => (
            <button
              key={tab}
              className={`flex-1 py-2 text-sm font-bold text-center transition ${filter === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                }`}
              onClick={() => setFilter(tab as any)}
            >
              {tab === 'all'
                ? t('MyMealTrain.all')
                : tab === 'admin'
                  ? t('MyMealTrain.admin')
                  : tab === 'volunteer'
                    ? t('MyMealTrain.volunteer')
                    : t('MyMealTrain.viewer')}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">{t('MyMealTrain.loading')}</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : filteredTrains.length === 0 ? (
          <div className="text-center text-gray-600 py-20">
            <div className="text-5xl mb-4">🍲</div>
            <div className="text-lg font-bold mb-2">{t('MyMealTrain.no_meal_trains')}</div>
            <div className="text-sm">{t('MyMealTrain.try_filtering')}</div>
          </div>
        ) : (
          filteredTrains.map((train) => (
            <MealTrainCard key={train.id} train={train} showActions={true} />
          ))
        )}
      </div>
    </div>
  );
}

export default MealTrainScreen;
