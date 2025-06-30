// Core TypeScript Types for Meals Together

// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash?: string; // Optional for Google SSO users
  googleId?: string; // For Google SSO
  language: 'en' | 'he';
  dietaryRestrictions: DietaryRestriction[];
  createdAt: Date;
  updatedAt: Date;
}

export interface DietaryRestriction {
  id: string;
  name: string; // 'vegan', 'vegetarian', 'kosher', 'gluten-free', etc.
  description?: string;
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description?: string;
  location: string;
  datetime: Date;
  language: 'en' | 'he';
  mealType: MealType;
  expectedCount: number; // Initial estimate
  actualCount: number; // Calculated from participants
  createdBy: string; // User ID
  createdAt: Date;
  updatedAt: Date;
}

export type MealType = 'meat' | 'dairy' | 'vegetarian' | 'vegan' | 'kosher' | 'bbq' | 'other';

// Participant and Role Types
export interface UserEvent {
  id: string;
  userId: string;
  eventId: string;
  role: UserRole;
  joinedAt: Date;
}

export type UserRole = 'admin' | 'participant';

// Menu and Dish Types
export interface MenuAction {
  id: string;
  eventId: string;
  userId: string; // Who made the change
  actionType: MenuActionType;
  actionData: MenuActionData;
  timestamp: Date;
}

export type MenuActionType = 'add_category' | 'remove_category' | 'add_dish' | 'remove_dish' | 'update_dish' | 'move_item' | 'assign_dish' | 'unassign_dish';

export interface MenuActionData {
  itemId?: string; // For dish/category operations
  name?: string; // For add/update operations
  notes?: string; // For dish updates
  tags?: string[]; // For dish dietary tags
  assignedTo?: string; // User ID for assignments
  categoryId?: string; // For organizing dishes
  position?: number; // For reordering
  newPosition?: number; // For move operations
  isCategory?: boolean; // To distinguish categories from dishes
}

// Current menu state (computed from actions)
export interface MenuItem {
  id: string;
  name: string;
  notes?: string;
  tags: string[]; // Dietary tags like ['vegan', 'gluten-free']
  assignedTo?: string; // User ID or null if unassigned
  categoryId?: string; // Parent category
  position: number; // Order within category
  isCategory: boolean; // True for category headers
  createdAt: Date;
  updatedAt: Date;
}

// Share Link Types
export interface ShareLink {
  id: string;
  eventId: string;
  token: string; // Unique shareable token
  createdBy: string; // User ID
  expirationDate?: Date; // Optional expiration
  accessLevel: AccessLevel;
  usageCount: number; // How many times clicked
  createdAt: Date;
}

export type AccessLevel = 'view_only' | 'join_and_edit';

// Computed/Display Types (not stored directly)
export interface EventWithDetails {
  event: Event;
  participants: UserEvent[];
  menu: MenuItem[];
  shareLink?: ShareLink;
  userRole?: UserRole; // Current user's role in this event
}

// Join/Share Flow Types
export interface EventPreview {
  event: Pick<Event, 'id' | 'title' | 'datetime' | 'location' | 'mealType'>;
  participantCount: number;
  isPublic: boolean; // Whether non-participants can view details
}

export interface JoinEventRequest {
  eventId: string;
  shareToken: string;
  userId: string;
}

// Utility Types
export type CreateUserRequest = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUserRequest = Partial<Pick<User, 'name' | 'language' | 'dietaryRestrictions'>>;
export type CreateEventRequest = Omit<Event, 'id' | 'createdBy' | 'actualCount' | 'createdAt' | 'updatedAt'>;
export type UpdateEventRequest = Partial<Pick<Event, 'title' | 'description' | 'location' | 'datetime' | 'mealType' | 'expectedCount'>>;

// API Response Types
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

