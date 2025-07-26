import { getRequest } from "./apiServices";
export const fetchAverageAttendees = async (): Promise<number | null> => {
  try {
    const response = await getRequest<{ average_actual_attendees_per_event: number }>(
      "analytics/average-attendees-actual"
    );
    return response.average_actual_attendees_per_event;
  } catch (error) {
    console.error("Error fetching actual average attendees:", error);
    return null;
  }
};
interface WeeklyActiveResponse {
  success: boolean;
  count: number;
  message?: string;
}

export const fetchWeeklyActiveAccounts = async (): Promise<number> => {
  const response = await getRequest<WeeklyActiveResponse>('/shabbat/analytics/weekly-active');
  if (response.success) {
    return response.count;
  } else {
    throw new Error(response.message || 'Failed to fetch weekly active accounts');
  }
};