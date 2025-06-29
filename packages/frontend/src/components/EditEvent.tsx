// import { Event } from '@eventix/shared';

// interface EditEventProps {
//   open: boolean;
//   onClose: () => void;
//   onSave: () => void;
//   editedEvent: Partial<Event>;
//   originalEvent: Event;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const EditEvent = ({
//   open,
//   onClose,
//   onSave,
//   editedEvent,
//   originalEvent,
//   onChange,
// }: EditEventProps) => {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//         <h3 className="text-xl font-semibold mb-4">Edit Event</h3>

//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium mb-1">Title</label>
//             <input
//               name="title"
//               value={editedEvent.title || ''}
//               placeholder={originalEvent.title ?? ''}
//               onChange={onChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Location</label>
//             <input
//               name="location"
//               value={editedEvent.location || ''}
//               placeholder={originalEvent.location ?? ''}
//               onChange={onChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Date & Time</label>
//             <input
//               name="datetime"
//               type="datetime-local"
//               value={
//                 editedEvent.datetime !== undefined
//                   ? new Date(editedEvent.datetime).toISOString().slice(0, 16)
//                   : originalEvent.datetime
//                     ? new Date(originalEvent.datetime).toISOString().slice(0, 16)
//                     : ''
//               }
//               onChange={onChange}
//               className="w-full p-2 border rounded"
//             />


//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Expected Count</label>
//             <input
//               name="expectedCount"
//               type="number"
//               value={editedEvent.expectedCount ?? ''}
//               placeholder={
//                 originalEvent.expectedCount !== undefined
//                   ? String(originalEvent.expectedCount)
//                   : ''
//               }
//               onChange={onChange}
//               className="w-full p-2 border rounded"
//             />

//           </div>
//         </div>

//         <div className="mt-6 flex justify-end gap-3">
//           <button
//             onClick={onSave}
//             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Save
//           </button>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditEvent;

import { Event } from '@eventix/shared';

interface EditEventProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  onCreateNewEvent: (eventData: Partial<Event>) => void;
  editedEvent: Partial<Event>;
  originalEvent: Event;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const EditEvent = ({
  open,
  onClose,
  onSave,
  onCreateNewEvent,
  editedEvent,
  originalEvent,
  onChange,
}: EditEventProps) => {
  if (!open) return null;

  const getCurrentEventData = (): Partial<Event> => {
    return {
      title: editedEvent.title || originalEvent.title,
      location: editedEvent.location || originalEvent.location,
      datetime: editedEvent.datetime || originalEvent.datetime,
      expectedCount: editedEvent.expectedCount ?? originalEvent.expectedCount,
    };
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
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
        </div>

        <div className="mt-6 flex justify-end gap-3 flex-wrap">
          <button
            onClick={onSave}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>

          <button
            onClick={() => onCreateNewEvent(getCurrentEventData())}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            יצירת אירוע חדש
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
