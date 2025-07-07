import React, { useState, useEffect } from 'react';
import { AssignedMenuItem, MenuItem, MenuAction, User } from '../../../shared/src';
import { useTranslation } from 'react-i18next';
import { fetchAssignedMenuItems } from '../services/menuActionService';
import FronRemovebutton from './FrontRemoveDish';
import FrontEditDishForm from './FrontEditDish';
import ModalWithButton from './ModalWithButton';
import { sendMenuAction } from '../services/menuActionService';
import { fetchAuthenticatedUser } from '../services/usersService';
import { useParams } from 'react-router-dom';

const MenuDisplay: React.FC = () => {

  const { t }: any = useTranslation();
  const { eventId } = useParams();

  const [assignedMenuItems, setAssignedMenuItems] = useState<AssignedMenuItem[] | null>(null);
  const [eventName, setEventName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const loggedInUserId = user ? user.id : '';

  useEffect(() => {
    const getUser = async () => {
      try {
        const currentUser = await fetchAuthenticatedUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      }
    };
    getUser();
  }, []);

  const loadMenu = async () => {
    setLoading(true);
    setError(null);
    try {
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

  useEffect(() => {
    if (!eventId) {
      setError(t('MenuDisplay.no_event_id'));
      return;
    }
    loadMenu();
  }, [eventId, t]);

  const createMenuActionObject = (
    actionType: 'assign_dish' | 'unassign_dish',
    item: MenuItem,
    assignedUserId: string | null
  ): MenuAction => ({
    eventId: eventId || '',
    userId: loggedInUserId,
    actionType,
    timestamp: new Date(),
    actionData: {
      itemId: item.id,
      name: item.name,
      notes: item.notes,
      tags: item.tags,
      assignedTo: actionType === 'assign_dish' ? loggedInUserId : undefined,
      categoryId: item.categoryId,
      position: item.position,
      newPosition: 0,
      isCategory: item.isCategory,
    },
  });

  // ✅ Spinner loading UI
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-40 gap-2">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        <span className="text-gray-500 text-sm">{t('MenuDisplay.loading')}</span>
      </div>
    );
  }

  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!assignedMenuItems || assignedMenuItems.length === 0)
    return <div className="p-6 text-gray-600">{t('MenuDisplay.no_items')}</div>;

  const categories = assignedMenuItems.filter(e => e.item.isCategory).map(e => e.item);
  const dishes = assignedMenuItems.filter(e => !e.item.isCategory);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 text-gray-900">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
        {t('MenuDisplay.title')}
        {eventName && <span className="font-medium text-gray-500"> {eventName}</span>}
      </h1>

      <div className="flex flex-wrap gap-6">
        {categories.map(category => {
          const categoryDishes = dishes
            .filter(d => d.item.categoryId === category.id)
            .sort((a, b) => (a.item.position ?? 0) - (b.item.position ?? 0));

          return (
            <div key={category.id} className="w-full lg:w-[calc(33%-1rem)] p-5 bg-white shadow-md rounded-2xl border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-700 mb-5 border-b pb-2">{category.name}</h2>

              {categoryDishes.length === 0 ? (
                <p className="text-sm text-gray-400 italic">{t('MenuDisplay.no_dishes_in_category')}</p>
              ) : (
                <div className="space-y-3">
                  {categoryDishes.map(({ item, assignedUser }) => {
                    const isAssigned = !!assignedUser;
                    const isMine = assignedUser?.id === loggedInUserId;
                    return (
                      <div key={item.id} className="flex justify-between items-center px-4 py-3 rounded-lg border bg-gray-50 hover:bg-gray-100 transition">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 w-full">
                          <div className="flex-1">
                            <span className="text-base font-medium text-gray-800">{item.name}</span>
                            {item.notes && <p className="text-sm text-gray-500 mt-1">{item.notes}</p>}
                            {item.tags.length > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.tags.map((tag, idx) => (
                                  <span key={idx} className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
                                ))}
                              </div>
                            )}
                            <span className="text-sm text-gray-500 block mt-2">
                              {assignedUser?.name || t('MenuDisplay.not_assigned')}
                            </span>
                            <div style={{textAlign:'center',marginRight:'20px'}}>
                              <div style={{
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '8px',
                                backgroundColor: '#eaf3ff',
                                color: '#0056b3',
                                fontWeight: 'bold',
                                fontSize: '16px',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s',
                                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                              }}>
                                <ModalWithButton buttonLabel="עדכן מנה">
                                  <FrontEditDishForm
                                    dish={item}
                                    eventId={eventId!}
                                    onUpdate={loadMenu}
                                  />
                                </ModalWithButton>
                              </div>
                              <div style={{
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '8px',
                                backgroundColor: '#fcebea',
                                color: '#a94442',
                                fontWeight: 'bold',
                                fontSize: '16px',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s',
                                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                              }}>
                                <ModalWithButton buttonLabel="מחק מנה">
                                  <FronRemovebutton
                                    dish={item}
                                    eventId={eventId!}
                                    onUpdate={loadMenu}
                                  />
                                </ModalWithButton>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            {!isAssigned && user && (
                              <button
                                onClick={async () => {
                                  const action = createMenuActionObject('assign_dish', item, user.id);
                                  console.log("Sending menu action:", action);
                                  try {
                                    await sendMenuAction(action);
                                    setAssignedMenuItems(prev =>
                                      prev ? prev.map(i =>
                                        i.item.id === item.id
                                          ? { ...i, assignedUser: user }
                                          : i
                                      ) : prev
                                    );
                                  } catch (err) {
                                    console.error('שגיאה בשיבוץ:', err);
                                  }
                                }}
                                className="px-4 py-1.5 text-sm rounded-md font-medium bg-green-600 hover:bg-green-700 text-white"
                              >
                                {t('MenuDisplay.assign_to_user')}
                              </button>
                            )}

                            {isAssigned && isMine && (
                              <button
                                onClick={async () => {
                                  const action = createMenuActionObject('unassign_dish', item, null);
                                  try {
                                    await sendMenuAction(action);
                                    setAssignedMenuItems(prev =>
                                      prev ? prev.map(i =>
                                        i.item.id === item.id
                                          ? { ...i, assignedUser: undefined }
                                          : i
                                      ) : prev
                                    );
                                  } catch (err) {
                                    console.error('שגיאה בשחרור:', err);
                                  }
                                }}
                                className="px-4 py-1.5 text-sm rounded-md font-medium bg-red-500 hover:bg-red-600 text-white"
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
    </main>
  );
};

export default MenuDisplay;
