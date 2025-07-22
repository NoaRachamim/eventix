import { getRequest, postRequest, putRequest, deleteRequest } from './apiServices';
import { MealTrains, MealTrainDates } from '../../../shared'; // ajuste le chemin si besoin
export const cancelVolunteer = async (mealTrainDateId: string): Promise<void> => {
    return await deleteRequest(`/mealtrains/volunteer/${mealTrainDateId}`);
};
// 1. Récupérer toutes les dates d’un meal train
export const getMealTrainDates = async (mealTrainId: string): Promise<MealTrainDates[]> => {
    return await getRequest(`/mealtrains/${mealTrainId}/dates`);
};
// 2. Mettre à jour les informations du meal train
export const updateMealTrain = async (mealTrainId: string, updatedData: Partial<MealTrains>): Promise<MealTrains> => {
    return await putRequest(`/mealtrains/${mealTrainId}`, updatedData);
};
// 3. S’inscrire comme volontaire à une date spécifique
export const volunteerForDate = async (
    mealTrainDateId: string,
    userId: string,
    name: string,
    email: string
): Promise<MealTrainDates> => {
    return await postRequest(`/mealtrains/volunteer/${mealTrainDateId}`, {
        userId,
        name,
        email,
    });
};
// 4. Obtenir les e-mails des volontaires d’un meal train
export const getVolunteerEmails = async (mealTrainId: string): Promise<string[]> => {
    return await getRequest(`/mealtrains/${mealTrainId}/volunteer-emails`);
};
export const unvolunteerFromMeal = async (dateId: string) => {
  return await putRequest(`/mealtrain-dates/${dateId}/unvolunteer`, {});
};
export const volunteerForMeal = async (mealTrainId: string, dateId: string, payload: { name: string; phone: string }) => {
    return await postRequest(`/mealtrains/${mealTrainId}/dates/${dateId}/volunteer`, payload);
};
// 1.bis. Récupérer les infos d’un meal train spécifique
export const getMealTrainById = async (mealTrainId: string): Promise<MealTrains> => {
    return await getRequest(`/mealtrains/${mealTrainId}`);
};
// 0. Récupérer tous les meal trains
export const getAllMealTrains = async (): Promise<MealTrains[]> => {
    return await getRequest(`/mealtrains`);
};






