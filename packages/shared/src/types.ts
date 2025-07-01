
// Core TypeScript Types for Meals Together
// User and Authentication Types
export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash?: string;
    googleId?: string;
    language: 'en' | 'he';
    dietaryRestrictions: DietaryRestriction[];
    createdAt: Date;
    updatedAt: Date;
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
}
export type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';
export interface UserEvent {
    id: string;
    userId: string;
    eventId: string;
    role: UserRole;
    joinedAt: Date;
}
export type UserRole = 'admin' | 'participant';
export interface MenuAction {
    id: string;
    eventId: string;
    userId: string;
    actionType: MenuActionType;
    actionData: MenuActionData;
    timestamp: Date;
}
export type MenuActionType = 'add_category' | 'remove_category' | 'add_dish' | 'remove_dish' | 'update_dish' | 'update_category' | 'move_item' | 'assign_dish' | 'unassign_dish';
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
    userRole?: UserRole;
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
export interface AssignedMenuItem{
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
    data: Event[];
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
export interface MenuActionResponse extends BaseResponse {
    data: MenuAction;
}
export interface UsersResponse extends BaseResponse {
    data: User[];
}
export interface UserResponse extends BaseResponse {
    data: User;
}
//# sourceMappingURL=types.d.ts.map
//=================================================
//מייצג פרטי אורע מקוצרים להצגה לכולם
export interface EventDetailsView {
  title: string;
  datetime: Date; 
  location: string;
  description: string;
  DietaryRestriction:string[];
  joinedCount: number;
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
//===================================================
