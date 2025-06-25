import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MenuItem, User } from '../../../shared/src/types';
import { useTranslation } from 'react-i18next';

interface AssignedMenuItem {
  assignedUser?: User;
  item: MenuItem;
}

const MenuDisplay: React.FC = () => {
  const { t }:any= useTranslation();
  const rawEventId = useParams<{ eventId: string }>().eventId;
  const eventId = rawEventId || '646c8230-c716-4839-90ac-470721574d3a';

  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);

  useEffect(() => {
    const getMenu = async () => {
      try {
        const res = await fetch(`/api/menu-actions/event/${eventId}`);
        const json = await res.json();

        if (Array.isArray(json.assignedMenuItems)) {
          setAssignedMenuItems(json.assignedMenuItems);
        } else {
          setAssignedMenuItems([]);
        }
      } catch (err) {
        console.error('Error loading menu:', err);
        setAssignedMenuItems([]);
      }
    };

    getMenu();
  }, [eventId]);

  if (!Array.isArray(assignedMenuItems)) {
    return <div className="p-6 text-gray-600">{t('MenuDisplay.loading')}</div>;
  }

  const categories = assignedMenuItems
    .filter((entry) => entry.item.isCategory)
    .map((entry) => entry.item);

  const dishes = assignedMenuItems.filter((entry) => !entry.item.isCategory);

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 bg-white text-gray-900">
      <h1 className="text-3xl font-bold mb-8 border-b border-gray-300 pb-4">
        {t('MenuDisplay.title')} <span className="text-green-700">{eventId}</span>
      </h1>

      {categories.length === 0 && (
        <p className="text-gray-500 italic">{t('MenuDisplay.no_items')}</p>
      )}

      {categories.map((category) => (
        <section key={category.id} className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
            {category.name}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes
              .filter((dish) => dish.item.categoryId === category.id)
              .sort((a, b) => a.item.position - b.item.position)
              .map((dish) => {
                const { item, assignedUser } = dish;
                const isAssigned = !!assignedUser;

                return (
                  <div
                    key={item.id}
                    className={`rounded-lg p-5 border shadow-sm transition ${
                      isAssigned
                        ? 'bg-gray-100 border-green-300'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>

                    <p className="text-sm text-gray-700 mb-1">
                      {t('MenuDisplay.tags')}:{' '}
                      {item.tags.length ? item.tags.join(', ') : t('MenuDisplay.none')}
                    </p>

                    <p className="text-sm text-gray-700 mb-1">
                      {t('MenuDisplay.assigned_to')}{' '}
                      <span className="font-medium text-gray-900">
                        {assignedUser?.name || t('MenuDisplay.not_assigned')}
                      </span>
                    </p>

                    {item.notes && (
                      <p className="text-sm text-gray-500 mb-2 italic">
                        {t('MenuDisplay.notes')} {item.notes}
                      </p>
                    )}

                    <div className="mt-3">
                      {isAssigned ? (
                        <button
                          onClick={() => console.log('Unassign', item.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
                        >
                          {t('MenuDisplay.unassign')}
                        </button>
                      ) : (
                        <button
                          onClick={() => console.log('Assign', item.id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded text-sm"
                        >
                          {t('MenuDisplay.assign_to_user')}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
};

export default MenuDisplay;
