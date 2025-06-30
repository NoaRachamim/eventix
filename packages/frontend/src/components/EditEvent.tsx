import { Event } from '@eventix/shared';

interface EditEventProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  /*onCreateNewEvent: (eventData: Partial<Event>) => void;*/
  editedEvent: Partial<Event>;
  originalEvent: Event;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const EditEvent = ({
  open,
  onClose,
  onSave,
  /*onCreateNewEvent,*/
  editedEvent,
  originalEvent,
  onChange,
}: EditEventProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md max-h-[90vh] flex flex-col">
        <div className="overflow-y-auto space-y-4 mb-4 pr-1" style={{ maxHeight: '70vh' }}>
          <h3 className="text-xl font-semibold mb-4">Edit Event</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                name="title"
                value={editedEvent.title || ''}
                placeholder={originalEvent.title ?? ''}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                name="description"
                value={editedEvent.description || ''}
                placeholder={originalEvent.description ?? ''}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input
                name="location"
                value={editedEvent.location || ''}
                placeholder={originalEvent.location ?? ''}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Date & Time</label>
              <input
                name="datetime"
                type="datetime-local"
                value={
                  editedEvent.datetime !== undefined
                    ? new Date(editedEvent.datetime).toISOString().slice(0, 16)
                    : originalEvent.datetime
                      ? new Date(originalEvent.datetime).toISOString().slice(0, 16)
                      : ''
                }
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <input
                name="language"
                value={editedEvent.language || ''}
                placeholder={originalEvent.language ?? ''}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Meal Type</label>
              <input
                name="mealType"
                value={editedEvent.mealType || ''}
                placeholder={originalEvent.mealType ?? ''}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Expected Count</label>
              <input
                name="expectedCount"
                type="number"
                value={editedEvent.expectedCount ?? ''}
                placeholder={
                  originalEvent.expectedCount !== undefined
                    ? String(originalEvent.expectedCount)
                    : ''
                }
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                name="isLimited"
                type="checkbox"
                checked={editedEvent.isLimited ?? originalEvent.isLimited ?? false}
                onChange={(e) =>
                  onChange({
                    ...e,
                    target: {
                      ...e.target,
                      name: 'isLimited',
                      value: e.target.checked ? 'true' : 'false',
                    },
                  } as React.ChangeEvent<HTMLInputElement>)
                }
              />
              <label className="text-sm">Is Limited</label>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 flex-wrap mt-auto">
          {/*
          <button
            onClick={() => onCreateNewEvent(editedEvent)}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            יצירת אירוע חדש
          </button>
          */}

          <button
            onClick={onSave}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditEvent;

