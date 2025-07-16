
// Core TypeScript Types for Meals Together
// User and Authentication Types
export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash?: string; // Optional for Google SSO users
    googleId?: string; // For Google SSO
    language: 'en' | 'he';
    dietaryRestrictions?: DietaryRestriction[];
    createdAt: Date;
    updatedAt: Date;
    role: UserRole;
    imageUrl?: string;
    profile_image?: string;
}

export type UserRole = 'administrator' | 'user';
export interface NotificationPreferences {
  id: number;
  created_at: Date;
  updated_at: Date;
  user_id: string; // UUID

  notify_event_created: boolean;
  notify_event_updated: boolean;
  notify_reminder: boolean;
  notify_menu_changed: boolean;
}
export interface NotificationPreferencesResponse extends BaseResponse {
  data: NotificationPreferences;
}

export interface UpdateNotificationPreferencesDto {
  notify_event_created?: boolean;
  notify_event_updated?: boolean;
  notify_reminder?: boolean;
  notify_menu_changed?: boolean;
}
export interface DietaryRestriction {
  id: string;
  name: string;
  description?: string;
}
export interface Event {
    id: string;
    title: string;
    description?: string;
    location: string;
    datetime: Date;
    language: 'en' | 'he';
    mealType: MealType;
    expectedCount: number;
    actualCount: number;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    isLimited: boolean;
    thumbnail:string;
    userRole?: UserEventRole; // Role של המשתמש הנוכחי באירוע הזה
}
export type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';
export interface UserEvent {
    id: string;
    userId: string;
    eventId: string;
    role: UserEventRole;
    joinedAt: Date;
}

export type UserEventRole = 'admin' | 'participant';

// Menu and Dish Types
export interface MenuAction {
    id: string;
    eventId: string;
    userId: string;
    actionType: MenuActionType;
    actionData: MenuActionData;
    timestamp: Date;
}
export type MenuActionType = 'add_category' | 'remove_category' | 'update_category' | 'add_dish' | 'remove_dish' | 'update_dish' | 'update_category' | 'move_item' | 'assign_dish' | 'unassign_dish';
export interface MenuActionData {
  itemId?: string;
  name?: string;
  notes?: string;
  tags?: string[];
  assignedTo?: string;
  categoryId?: string;
  position?: number;
  newPosition?: number;
  isCategory?: boolean;
}
export interface MenuItem {
  id: string;
  name: string;
  notes?: string;
  tags: string[];
  assignedTo?: string;
  categoryId?: string;
  position: number;
  isCategory: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface JwtPayload {
    userId: string;
    email?: string;
}

// Share Link Types
export interface ShareLink {
  id: string;
  eventId: string;
  token: string;
  createdBy: string;
  expirationDate?: Date;
  accessLevel: AccessLevel;
  usageCount: number;
  createdAt: Date;
}
export type AccessLevel = 'view_only' | 'join_and_edit';
export interface EventWithDetails {
    event: Event;
    participants: UserEvent[];
    menu: MenuItem[];
    shareLink?: ShareLink;
    UserEventRole?: UserEventRole; // Current user's role in this event
}
export interface EventPreview {
  event: Pick<Event, 'id' | 'title' | 'datetime' | 'location' | 'mealType'>;
  participantCount: number;
  isPublic: boolean;
}
export interface JoinEventRequest {
  eventId: string;
  shareToken: string;
  userId: string;
}
export interface AssignedMenuItem {
    assignedUser?: User;
    item: MenuItem;
}
export type CreateUserRequest = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUserRequest = Partial<Pick<User, 'name' | 'language' | 'dietaryRestrictions'>>;
export type CreateEventRequest = Omit<Event, 'id' | 'createdBy' | 'actualCount' | 'createdAt' | 'updatedAt'>;
export type UpdateEventRequest = Partial<Pick<Event, 'title' | 'description' | 'location' | 'datetime' | 'mealType' | 'expectedCount'>>;
export interface BaseResponse {
  success: boolean;
  error?: string;
}
export interface EventResponse extends BaseResponse {
  data: Event;
}
export interface EventsResponse extends BaseResponse {
    success: boolean;
    data: Event[];
    totalItems?: number;     // סך כל האירועים במערכת
    totalPages?: number;     // כמה עמודים יש בסה"כ
    currentPage?: number;    // העמוד הנוכחי
    error?: string;
}
// מייצג משתתף בארוע עם העדפת התזונה שלו
export interface Attendee {
  name: string;
  dietaryRestrictions?: string[];
}
// תגובה מהשרת שמכיל דטה של כל המשתתפים בארוע עם העדפות התזונה שלהם
export interface AttendeesResponse {
  success: boolean;
  data: Attendee[];
  error?: string;
}
//מייצג פרטי אורע מקוצרים להצגה לכולם
export interface EventDetailsView {
  title: string;
  datetime: Date;
  location: string;
  description: string;
  DietaryRestriction:string[];
  joinedCount: number;
}

//מחזיר פרטי ארוע מלאים + העדפות תזונה + רמת גישה והאים מחובר
export type ShareLinkFullEvent = {
  event: Event & {
    participants: Attendee[];
  };
  accessLevel: string;
  isAuthenticated: true;
};

//מחזיר שגיאה כאשר אין קישור שיתוף תקין
export type ShareLinkErrorResult = {
  error: string;
  status: number;
};
//מחזיר את פרטי הארוע כאשר המשתמש לא מחובר
export type ShareLinkNotAuthenticatedSuccess = {
  event: EventDetailsView;
  accessLevel: string;
  isAuthenticated: false;
};

export interface AssignedMenuResponse {
    success: boolean;
    eventName?: string;
    assignedMenuItems: AssignedMenuItem[];
    error?: string;
}

export interface MenuActionsResponse extends BaseResponse {
  data: MenuAction[];
}


export interface EventsResponse extends BaseResponse {
    success: boolean;
    data: Event[];
    totalItems?: number;     // סך כל האירועים במערכת
    totalPages?: number;     // כמה עמודים יש בסה"כ
    currentPage?: number;    // העמוד הנוכחי
    error?: string;
}
export interface UserEventResponse extends BaseResponse {
    data: UserEvent;
}
export interface UserEventsResponse extends BaseResponse {
    data: UserEvent[];
}
export interface MenuActionResponse extends BaseResponse {
  data: MenuAction;
}
export interface UsersResponse extends BaseResponse {
  data: User[];
}
export interface UserResponse extends BaseResponse {
  data: User;
}
export interface MenuActionsResponse extends BaseResponse {
  data: MenuAction[];
}
export interface MenuActionResponse extends BaseResponse {
  data: MenuAction;
}

// מייצג משתתף בארוע עם העדפת התזונה שלו
export interface Attendee {
    name: string;
    dietaryRestrictions?: string[];
}
// תגובה מהשרת שמכיל דטה של כל המשתתפים בארוע עם העדפות התזונה שלהם
export interface AttendeesResponse {
    success: boolean;
    data: Attendee[];
    error?: string;
}
//# sourceMappingURL=types.d.ts.map
export interface ShabbatDataForFrontend {
    dateEnglish: string;
    dateHebrew: string;
    parasha: string;
    locations: LocationDataForFrontend[];
}

export interface LocationDataForFrontend {
    type: string;
    name: string;
    subtitle: string;
    myStatus: string;
    confirmedCount: number;
    pendingCount: number;
    confirmedNames: string[];
    pendingNames: string[];
}
export interface MealTrains {
  id:string,
  name:string,
  address:string
  startDate:Date
  endDate:Date
  peopleCount:number,
  dietaryInfo:string
  deliveryTime:string
  adminUserId:string
  shareToken:string
  createdAt:Date
}

//# sourceMappingURL=types.d.ts.map
// Meal Train Types
export interface MealTrain {
    id: string;
    name: string;                  // "Cohen Family"
    address: string;               // "123 Ben Yehuda St, Tel Aviv"
    startDate: Date;               // "2024-12-18"
    endDate: Date;                 // "2024-12-25"
    peopleCount: number;           // "2 adults + 2 kids"
    dietaryInfo: string;           // "Kosher, no nuts"
    deliveryTime: string;          // "12:00-17:00"
    adminUserId: string;           // Who created/manages it
    shareToken: string;            // For share links
    createdAt: Date;
}

export interface MealTrainDate {
    id: string;
    mealTrainId: string;          // ID of the associated meal train
    date: Date;                   // "2024-12-18"
    volunteerUserId?: string;     // NULL if nobody volunteered
    volunteerName?: string;       // "David & Sarah"
    mealDescription: string;      // "Chicken and rice"
    notes?: string;               // Optional message
    reminderDays: number;         // 1, 2, or 3
    createdAt: Date;
}

// Responses for Meal Train
export interface MealTrainResponse extends BaseResponse {
    data: MealTrain;
}

export interface MealTrainsResponse extends BaseResponse {
    data: MealTrain[];
}

export interface MealTrainDateResponse extends BaseResponse {
    data: MealTrainDate;
}

export interface MealTrainDatesResponse extends BaseResponse {
    data: MealTrainDate[];
}
