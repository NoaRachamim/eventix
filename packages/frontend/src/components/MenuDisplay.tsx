import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MenuItem, User, AssignedMenuItem } from '../../../shared/src';
import { useTranslation } from 'react-i18next';

const MenuDisplay: React.FC = () => {
  const { t }: any = useTranslation();
  const rawEventId = useParams<{ eventId: string }>().eventId;
  const eventId = rawEventId || '646c8230-c716-4839-90ac-470721574d3a';

  // מזהה משתמש סטטי - כאן תוכל לשים את ה-UUID שלך
  const loggedInUserId = '123e4567-e89b-12d3-a456-426614174000';

  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);

  useEffect(() => {
    const getMenu = async () => {
      try {
        const res = await fetch(`/api/menu-actions/event/${eventId}`);
        const json = await res.json();
        setAssignedMenuItems(Array.isArray(json.assignedMenuItems) ? json.assignedMenuItems : []);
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

  function createMenuActionObject(
    actionType: 'assign_dish' | 'unassign_dish',
    item: MenuItem,
    assignedUserId: string | null,
    currentUserId: string,
    eventId: string
  ) {
     return {
    id: undefined, // יווצר אוטומטית במסד (gen_random_uuid())
    eventid: eventId,
    userid: currentUserId,
    actiontype: actionType,
    timestamp: new Date(),
    itemid: item.id,
    name: item.name,
    notes: item.notes || null,
    tags: item.tags.length > 0 ? item.tags : null,
    assignedto: assignedUserId,
    categoryid: item.categoryId || null,
    position: item.position || null,
    newposition: null,
    iscategory: item.isCategory,
  };
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
        {t('MenuDisplay.title')}
      </h1>

      {categories.length === 0 ? (
        <p className="text-gray-500 italic text-center">{t('MenuDisplay.no_items')}</p>
      ) : (
        <div className="flex flex-wrap gap-6">
          {categories.map((category) => {
            const categoryDishes = dishes
              .filter((dish) => dish.item.categoryId === category.id)
              .sort((a, b) => a.item.position - b.item.position);

            return (
              <div
                key={category.id}
                className="w-full lg:w-[calc(33%-1rem)] rounded-2xl p-5 shadow-md border border-gray-200 bg-white transition hover:shadow-lg"
              >
                <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">
                  {category.name}
                </h2>

                {categoryDishes.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">
                    {t('MenuDisplay.no_dishes_in_category')}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {categoryDishes.map(({ item, assignedUser }) => {
                      const isAssigned = !!assignedUser;
                      const isMine = assignedUser?.id === loggedInUserId;

                      return (
                        <div
                          key={item.id}
                          className="flex justify-between items-center px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
                            <div className="flex-1">
                              <span className="text-base font-medium text-gray-800">
                                {item.name}
                              </span>

                              {item.notes && (
                                <p className="text-sm text-gray-500 mt-1">
                                  {item.notes}
                                </p>
                              )}

                              {item.tags.length > 0 && (
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {item.tags.map((tag, idx) => (
                                    <span
                                      key={idx}
                                      className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}

                              <span className="text-sm text-gray-500 block mt-2">
                                {assignedUser?.name || t('MenuDisplay.not_assigned')}
                              </span>
                            </div>

                            <div className="flex gap-2">
                              {!isAssigned && (
                                <button
                                  onClick={() => {
                                    const menuAction = createMenuActionObject(
                                      'assign_dish',
                                      item,
                                      loggedInUserId,
                                      loggedInUserId,
                                      eventId
                                    );
                                 console.log(JSON.stringify(menuAction, null, 2));

                                  }}
                                  className="px-4 py-1.5 text-sm rounded-md transition font-medium bg-green-600 hover:bg-green-700 text-white"
                                >
                                  {t('MenuDisplay.assign_to_user')}
                                </button>
                              )}

                              {isAssigned && isMine && (
                                <button
                                  onClick={() => {
                                    const menuAction = createMenuActionObject(
                                      'unassign_dish',
                                      item,
                                      null,
                                      loggedInUserId,
                                      eventId
                                    );
                                    console.log(menuAction);
                                  }}
                                  className="px-4 py-1.5 text-sm rounded-md transition font-medium bg-red-500 hover:bg-red-600 text-white"
                                >
                                  {t('MenuDisplay.unassign')}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default MenuDisplay;
