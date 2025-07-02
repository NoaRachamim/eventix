import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AssignedMenuItem } from '../../../shared/src';
import { useTranslation } from 'react-i18next';
import { fetchAssignedMenuItems } from '../services/menuActionService';
import FronRemovebutton from './FrontRemoveDish';
import FrontEditDishForm from './FrontEditDish';
import ModalWithButton from './ModalWithButton';


const MenuDisplay: React.FC = () => {
  
  const { t }: any = useTranslation();
  const {eventId} = useParams<{ eventId: string }>();
  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
  const [eventName, setEventName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  console.log("eventId",eventId)

  useEffect(() => {
    if (!eventId) {
      setError(t('MenuDisplay.no_event_id'));
      return;
    }

    const loadMenu = async () => {
      setLoading(true);
      setError(null);
      try  {
        const response = await fetchAssignedMenuItems(eventId);
        setAssignedMenuItems(response.assignedMenuItems);
        setEventName(response.eventName || null);
      } catch (err: any) {
        console.error('Error loading menu:', err);
        setError(err.message || t('MenuDisplay.error_loading'));
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, [eventId, t]);

  if (loading) {
    return <div className="p-6 text-gray-600">{t('MenuDisplay.loading')}</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  if (!assignedMenuItems || assignedMenuItems.length === 0) {
    return <div className="p-6 text-gray-600">{t('MenuDisplay.no_items')}</div>;
  }

  const categories = assignedMenuItems
    .filter(entry => entry.item.isCategory)
    .map(entry => entry.item);

  const dishes = assignedMenuItems.filter(entry => !entry.item.isCategory);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
        {t('MenuDisplay.title')} {eventName && <span className="font-medium text-gray-500"> {eventName}</span>}
      </h1>

      <div className="flex flex-wrap gap-6">
        {categories.map(category => {
          const categoryDishes = dishes
            .filter(dish => dish.item?.categoryId === category.id)
            .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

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
                  {categoryDishes.map(({ item, assignedUser }) => (
                    <div
                      key={item.id}
                      className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50"
                    >
                      <span className="text-base font-medium text-gray-800">{item.name}</span>

                      {item.notes && <p className="text-sm text-gray-500 mt-1">{item.notes}</p>}

                      {item.tags && item.tags.length > 0 && (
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

                      {assignedUser?.name && (
                        <p className="text-sm text-blue-600 mt-2">{assignedUser.name}</p>
                      )}
                      <div style={{border:"solid black 2px"}}>
<ModalWithButton buttonLabel="עדכן מנה">
  <FrontEditDishForm dish={item} eventId={eventId!} />
</ModalWithButton>
</div>
<div style={{border:"solid black 2px",marginTop:"10px"}}>
<ModalWithButton buttonLabel="מחק מנה">
  <FronRemovebutton dish={item} eventId={eventId!}/>
</ModalWithButton>
</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default MenuDisplay;
