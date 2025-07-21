import { MenuAction,MenuActionData } from '@eventix/shared';
import { menuActionService } from '../services/menuActionService';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
interface Props {
  eventId: string;
  userId: string;
  assignedMenuItems: any[];
  setAssignedMenuItems: React.Dispatch<React.SetStateAction<any[]>>;
  t: any;
  isOwner: boolean;
}
export const useCategoryActions = ({ eventId, userId, assignedMenuItems, setAssignedMenuItems, t, isOwner }: Props) => {
  const handleDelete = async (categoryId: string) => {
    if (!isOwner || !eventId || !userId) return;
    const { isConfirmed } = await Swal.fire({
      title: t('confirm.deleteCategory'),
      text: t('confirm.deleteWarning'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085D6',
      confirmButtonText: t('button.delete'),
      cancelButtonText: t('button.cancel'),
    });
    if (!isConfirmed) return;
    const action: MenuAction = {
      id: crypto.randomUUID(),
      eventId,
      userId,
      actionType: 'remove_category',
      actionData: { itemId: categoryId, isCategory: true },
      timestamp: new Date(),
    };
    try {
      const resp = await menuActionService.sendAction(action);
      const removedItemId = resp.data;
      if (!removedItemId) throw new Error('itemid missing');
      setAssignedMenuItems(prev => prev.filter(i => i.item.id !== removedItemId));
      toast.success(t('messages.categoryDeleted'));
    } catch (e) {
      console.error('Failed to delete category:', e);
      toast.error(t('messages.deleteFailed'));
    }
  };
  const handleEdit = async (categoryId: string, currentName: string) => {
    if (!isOwner || !eventId || !userId) return;
    const { value: newName, isConfirmed } = await Swal.fire({
      title: t('swal.edit_title'),
      input: 'text',
      inputLabel: t('swal.edit_input'),
      inputValue: currentName,
      showCancelButton: true,
      confirmButtonText: t('swal.edit_confirm'),
      cancelButtonText: t('swal.edit_cancel'),
      inputValidator: (value) => {
        if (!value.trim()) return t('swal.edit_empty');
        return null;
      }
    });
    if (!isConfirmed || !newName?.trim()) return;
    const action: MenuAction = {
      id: crypto.randomUUID(),
      eventId,
      userId,
      actionType: 'update_category',
      actionData: { itemId: categoryId, name: newName.trim(), isCategory: true },
      timestamp: new Date(),
    };
    try {
      await menuActionService.sendAction(action);
      setAssignedMenuItems(prev =>
        prev.map(i =>
          i.item.id === categoryId
            ? { ...i, item: { ...i.item, name: newName.trim() } }
            : i
        )
      );
      toast.success(t('messages.categoryUpdated'));
    } catch (e) {
      console.error('Failed to update category:', e);
      toast.error(t('messages.updateFailed'));
    }
  };
  return { handleDelete, handleEdit };
};