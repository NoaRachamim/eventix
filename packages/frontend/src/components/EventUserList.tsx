
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Event, MealType } from '@eventix/shared';
// import { apiService } from '../services/apiServices';
// import EventCard from './EventCard';
// import Pagination from '@mui/material/Pagination';
// import TablePagination from '@mui/material/TablePagination';
// import {
//   Button, Dialog, DialogTitle, DialogContent, DialogActions,
//   MenuItem, Select, Checkbox, ListItemText, TextField, FormControl, InputLabel
// } from '@mui/material';

// const MEAL_TYPES: MealType[] = [
//   'meat', 'dairy', 'vegetarian', 'vegan', 'kosher', 'bbq', 'other'
// ];

// const FILTER_KEYS = [
//   { value: 'title', label: 'כותרת' },
//   { value: 'date', label: 'תאריך' },
//   { value: 'mealType', label: 'סוג הארוחה' }
// ];

// const SORT_KEYS = [
//   { value: 'title', label: 'לפי כותרת', sortAsc: 'title', sortDesc: 'titleDescending' },
//   { value: 'mealType', label: 'לפי סוג הארוחה', sortAsc: 'mealType', sortDesc: 'mealTypeDescending' },
//   { value: 'date', label: 'לפי תאריך', sortAsc: 'date', sortDesc: 'dateDescending' }
// ];

// const SORT_OPTIONS = [
//   { value: 'asc', label: 'מהתחלה לסוף' },
//   { value: 'desc', label: 'מהסוף להתחלה' }
// ];

// const UserEventsList: React.FC = () => {
//   const [events, setEvents] = useState<Event[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [page, setPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [total, setTotal] = useState(0);

//   // פילטר
//   const [searchTitle, setSearchTitle] = useState('');
//   const [selectedMealTypes, setSelectedMealTypes] = useState<MealType[]>([]);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [sort, setSort] = useState<string>('');

//   // דיאלוגים
//   const [filterDialogOpen, setFilterDialogOpen] = useState(false);
//   const [filterKey, setFilterKey] = useState<string>('title');
//   const [filterValue, setFilterValue] = useState<string>('');
//   const [filterMealTypes, setFilterMealTypes] = useState<MealType[]>([]);

//   const [sortDialogOpen, setSortDialogOpen] = useState(false);
//   const [sortKey, setSortKey] = useState<string>('title');
//   const [sortOrderDialog, setSortOrderDialog] = useState<'asc' | 'desc'>('asc');

//   const navigate = useNavigate();

//   // מביא אירועים מהשרת עם כל הפילטרים, המיון והעמוד הנוכחי
//   const fetchEvents = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const params = new URLSearchParams();
//       params.append('page', page.toString());
//       params.append('pageSize', pageSize.toString());
//       if (searchTitle) params.append('title', searchTitle);
//       if (selectedDate) params.append('date', selectedDate);
//       selectedMealTypes.forEach(type => params.append('mealType', type));
//       if (sort) params.append('sort', sort);

//       const { data } = await apiService.get<{ success: boolean; data: Event[]; total: number }>(
//         '/events/user-events?' + params.toString()
//       );
//       setEvents(data.data);
//       setTotal(data.total || 0);
//     } catch (e: any) {
//       setError(e?.message || 'שגיאה בטעינת אירועים');
//       setEvents([]);
//       setTotal(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//     // eslint-disable-next-line
//   }, [searchTitle, selectedMealTypes, selectedDate, sort, page, pageSize]);

//   // שינוי pageSize מחזיר לעמוד ראשון
//   const handlePageSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setPageSize(Number(e.target.value));
//     setPage(1);
//   };

//   // שינוי עמוד (עבור Pagination העגול)
//   const handlePageChange = (_: any, value: number) => {
//     setPage(value);
//   };

//   // שינוי עמוד (עבור TablePagination)
//   const handleTablePageChange = (_: any, newPage: number) => {
//     setPage(newPage + 1); // TablePagination מתחיל מ-0
//   };
//   const handleTableRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setPageSize(parseInt(event.target.value, 10));
//     setPage(1);
//   };

//   // דיאלוג פילטר (ללא אפשרות מיון)
//   const handleApplyFilter = () => {
//     setSearchTitle('');
//     setSelectedMealTypes([]);
//     setSelectedDate('');
//     if (filterKey === 'title') {
//       setSearchTitle(filterValue);
//     }
//     if (filterKey === 'date') {
//       setSelectedDate(filterValue);
//     }
//     if (filterKey === 'mealType') {
//       setSelectedMealTypes(filterMealTypes);
//     }
//     setPage(1);
//     setFilterDialogOpen(false);
//   };

//   // דיאלוג מיין
//   const handleApplySort = () => {
//     const sortObj = SORT_KEYS.find(k => k.value === sortKey);
//     if (sortObj) {
//       setSort(sortOrderDialog === 'asc' ? sortObj.sortAsc : sortObj.sortDesc);
//     }
//     setPage(1);
//     setSortDialogOpen(false);
//   };

//   return (
//     <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
//       <div
//         style={{
//           display: 'flex',
//           flexDirection: 'row-reverse',
//           alignItems: 'flex-start',
//           marginBottom: '20px'
//         }}
//       >
//         {/* אין סיידבר! */}

//         {/* תוכן ראשי */}
//         <section style={{ flex: 1 }}>
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '20px',
//               gap: '16px'
//             }}
//           >
//             <h2 style={{ margin: 0 }}>האירועים שלי ({total})</h2>
//             <div style={{ display: 'flex', gap: 8 }}>
//               <Button variant="outlined" color="primary" onClick={() => setFilterDialogOpen(true)}>
//                 פילטר
//               </Button>
//               <Button variant="outlined" color="secondary" onClick={() => setSortDialogOpen(true)}>
//                 מיין
//               </Button>
//             </div>
//           </div>

//           {/* דיאלוג פילטר */}
//           <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)}>
//             <DialogTitle>סינון</DialogTitle>
//             <DialogContent>
//               <FormControl fullWidth margin="normal">
//                 <InputLabel>key</InputLabel>
//                 <Select
//                   value={filterKey}
//                   label="key"
//                   onChange={e => {
//                     setFilterKey(e.target.value as string);
//                     setFilterValue('');
//                     setFilterMealTypes([]);
//                   }}
//                 >
//                   {FILTER_KEYS.map(opt => (
//                     <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//               {filterKey === 'mealType' ? (
//                 <FormControl fullWidth margin="normal">
//                   <InputLabel>value</InputLabel>
//                   <Select
//                     multiple
//                     value={filterMealTypes}
//                     onChange={e => setFilterMealTypes(e.target.value as MealType[])}
//                     renderValue={selected => (selected as string[]).join(', ')}
//                   >
//                     {MEAL_TYPES.map(type => (
//                       <MenuItem key={type} value={type}>
//                         <Checkbox checked={filterMealTypes.indexOf(type) > -1} />
//                         <ListItemText primary={type} />
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>
//               ) : filterKey === 'date' ? (
//                 <TextField
//                   fullWidth
//                   margin="normal"
//                   label="תאריך"
//                   type="date"
//                   InputLabelProps={{ shrink: true }}
//                   value={filterValue}
//                   onChange={e => setFilterValue(e.target.value)}
//                 />
//               ) : (
//                 <TextField
//                   fullWidth
//                   margin="normal"
//                   label="כותרת"
//                   value={filterValue}
//                   onChange={e => setFilterValue(e.target.value)}
//                 />
//               )}
//             </DialogContent>
//             <DialogActions>
//               <Button onClick={() => setFilterDialogOpen(false)}>ביטול</Button>
//               <Button onClick={handleApplyFilter} variant="contained" color="primary">החל</Button>
//             </DialogActions>
//           </Dialog>

//           {/* דיאלוג מיין */}
//           <Dialog open={sortDialogOpen} onClose={() => setSortDialogOpen(false)}>
//             <DialogTitle>מיון</DialogTitle>
//             <DialogContent>
//               <FormControl fullWidth margin="normal">
//                 <InputLabel>key</InputLabel>
//                 <Select
//                   value={sortKey}
//                   label="key"
//                   onChange={e => setSortKey(e.target.value as string)}
//                 >
//                   {SORT_KEYS.map(opt => (
//                     <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//               <FormControl fullWidth margin="normal">
//                 <InputLabel>סדר</InputLabel>
//                 <Select
//                   value={sortOrderDialog}
//                   label="סדר"
//                   onChange={e => setSortOrderDialog(e.target.value as 'asc' | 'desc')}
//                 >
//                   {SORT_OPTIONS.map(opt => (
//                     <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </DialogContent>
//             <DialogActions>
//               <Button onClick={() => setSortDialogOpen(false)}>ביטול</Button>
//               <Button onClick={handleApplySort} variant="contained" color="primary">החל</Button>
//             </DialogActions>
//           </Dialog>

//           {/* הודעות שגיאה/טעינה */}
//           {error && (
//             <div
//               style={{
//                 padding: '12px',
//                 backgroundColor: '#f8d7da',
//                 color: '#721c24',
//                 border: '1px solid #f5c6cb',
//                 borderRadius: '4px',
//                 marginBottom: '20px'
//               }}
//             >
//               שגיאה: {error}
//             </div>
//           )}

//           {/* TablePagination מעל הגריד */}
//           <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0 12px 0' }}>
//             <TablePagination
//               component="div"
//               count={total}
//               page={page - 1}
//               onPageChange={handleTablePageChange}
//               rowsPerPage={pageSize}
//               onRowsPerPageChange={handleTableRowsPerPageChange}
//               rowsPerPageOptions={[5, 10, 25, 50, 100]}
//               labelRowsPerPage="שורות לעמוד:"
//               labelDisplayedRows={({ from, to, count }) =>
//                 `${from}-${to} מתוך ${count !== -1 ? count : `יותר מ-${to}`}`
//               }
//               style={{ direction: 'ltr' }}
//             />
//           </div>

//           {/* הגריד של האירועים */}
//           {loading ? (
//             <div style={{ textAlign: 'center', padding: '40px' }}>
//               טוען אירועים...
//             </div>
//           ) : events.length > 0 ? (
//             <div
//               style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
//                 gap: '16px',
//                 justifyItems: 'center'
//               }}
//             >
//               {events.map((event) => (
//                 <EventCard
//                   key={event.id}
//                   event={event}
//                   onClick={() => navigate(`/event/${event.id}`)}
//                 />
//               ))}
//             </div>
//           ) : (
//             <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
//               לא נמצאו אירועים
//             </div>
//           )}

//           {/* Pagination עגול מתחת לגריד */}
//           <div style={{ display: 'flex', justifyContent: 'center', margin: '32px 0' }}>
//             <Pagination
//               count={Math.ceil(total / pageSize)}
//               page={page}
//               onChange={handlePageChange}
//               color="primary"
//               showFirstButton
//               showLastButton
//             />
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// };

// export default UserEventsList;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Event, MealType } from '@eventix/shared';
import { apiService } from '../services/apiServices';
import EventCard from './EventCard';
import Pagination from '@mui/material/Pagination';
import TablePagination from '@mui/material/TablePagination';
import {
  Button, Dialog, DialogTitle, DialogContent, DialogActions,
  MenuItem, Select, Checkbox, ListItemText, TextField, FormControl, InputLabel
} from '@mui/material';

const MEAL_TYPES: MealType[] = [
  'meat', 'dairy', 'vegetarian', 'vegan', 'kosher', 'bbq', 'other'
];

const FILTER_KEYS = [
  { value: 'title', label: 'כותרת' },
  { value: 'date', label: 'תאריך' },
  { value: 'mealType', label: 'סוג הארוחה' }
];

const SORT_KEYS = [
  { value: 'title', label: 'לפי כותרת', sortAsc: 'title', sortDesc: 'titleDescending' },
  { value: 'mealType', label: 'לפי סוג הארוחה', sortAsc: 'mealType', sortDesc: 'mealTypeDescending' },
  { value: 'date', label: 'לפי תאריך', sortAsc: 'date', sortDesc: 'dateDescending' }
];

const SORT_OPTIONS = [
  { value: 'asc', label: 'מהתחלה לסוף' },
  { value: 'desc', label: 'מהסוף להתחלה' }
];

const UserEventsList: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  // פילטר
  const [searchTitle, setSearchTitle] = useState('');
  const [selectedMealTypes, setSelectedMealTypes] = useState<MealType[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [sort, setSort] = useState<string>('');

  // דיאלוגים
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [filterKey, setFilterKey] = useState<string>('title');
  const [filterValue, setFilterValue] = useState<string>('');
  const [filterMealTypes, setFilterMealTypes] = useState<MealType[]>([]);

  const [sortDialogOpen, setSortDialogOpen] = useState(false);
  const [sortKey, setSortKey] = useState<string>('title');
  const [sortOrderDialog, setSortOrderDialog] = useState<'asc' | 'desc'>('asc');

  const navigate = useNavigate();

  // מביא אירועים מהשרת עם כל הפילטרים, המיון והעמוד הנוכחי
  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('pageSize', pageSize.toString());
      if (searchTitle) params.append('title', searchTitle);
      if (selectedDate) params.append('date', selectedDate);
      selectedMealTypes.forEach(type => params.append('mealType', type));
      if (sort) params.append('sort', sort);

      const { data } = await apiService.get<{ success: boolean; data: Event[]; total: number }>(
        '/events/user-events?' + params.toString()
      );
      setEvents(data.data);
      setTotal(data.total || 0);
    } catch (e: any) {
      setError(e?.message || 'שגיאה בטעינת אירועים');
      setEvents([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, [searchTitle, selectedMealTypes, selectedDate, sort, page, pageSize]);

  // שינוי pageSize מחזיר לעמוד ראשון
  const handlePageSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  // שינוי עמוד (עבור Pagination העגול)
  const handlePageChange = (_: any, value: number) => {
    setPage(value);
  };

  // שינוי עמוד (עבור TablePagination)
  const handleTablePageChange = (_: any, newPage: number) => {
    setPage(newPage + 1); // TablePagination מתחיל מ-0
  };
  const handleTableRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(parseInt(event.target.value, 10));
    setPage(1);
  };

  // דיאלוג פילטר (ללא אפשרות מיון)
  const handleApplyFilter = () => {
    setSearchTitle('');
    setSelectedMealTypes([]);
    setSelectedDate('');
    if (filterKey === 'title') {
      setSearchTitle(filterValue);
    }
    if (filterKey === 'date') {
      setSelectedDate(filterValue);
    }
    if (filterKey === 'mealType') {
      setSelectedMealTypes(filterMealTypes);
    }
    setPage(1);
    setFilterDialogOpen(false);
  };

  // דיאלוג מיין
  const handleApplySort = () => {
    const sortObj = SORT_KEYS.find(k => k.value === sortKey);
    if (sortObj) {
      setSort(sortOrderDialog === 'asc' ? sortObj.sortAsc : sortObj.sortDesc);
    }
    setPage(1);
    setSortDialogOpen(false);
  };

  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row-reverse',
          alignItems: 'flex-start',
          marginBottom: '20px'
        }}
      >
        {/* אין סיידבר! */}

        {/* תוכן ראשי */}
        <section style={{ flex: 1 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              gap: '16px'
            }}
          >
            <h2 style={{ margin: 0 }}>האירועים שלי ({total})</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="outlined" color="primary" onClick={() => setFilterDialogOpen(true)}>
                פילטר
              </Button>
              <Button variant="outlined" color="secondary" onClick={() => setSortDialogOpen(true)}>
                מיין
              </Button>
            </div>
          </div>

          {/* דיאלוג פילטר */}
          <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)}>
            <DialogTitle>סינון</DialogTitle>
            <DialogContent>
              <FormControl fullWidth margin="normal">
                <InputLabel>key</InputLabel>
                <Select
                  value={filterKey}
                  label="key"
                  onChange={e => {
                    setFilterKey(e.target.value as string);
                    setFilterValue('');
                    setFilterMealTypes([]);
                  }}
                >
                  {FILTER_KEYS.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              {filterKey === 'mealType' ? (
                <FormControl fullWidth margin="normal">
                  <InputLabel>value</InputLabel>
                  <Select
                    multiple
                    value={filterMealTypes}
                    onChange={e => setFilterMealTypes(e.target.value as MealType[])}
                    renderValue={selected => (selected as string[]).join(', ')}
                  >
                    {MEAL_TYPES.map(type => (
                      <MenuItem key={type} value={type}>
                        <Checkbox checked={filterMealTypes.indexOf(type) > -1} />
                        <ListItemText primary={type} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              ) : filterKey === 'date' ? (
                <TextField
                  fullWidth
                  margin="normal"
                  label="תאריך"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={filterValue}
                  onChange={e => setFilterValue(e.target.value)}
                />
              ) : (
                <TextField
                  fullWidth
                  margin="normal"
                  label="כותרת"
                  value={filterValue}
                  onChange={e => setFilterValue(e.target.value)}
                />
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setFilterDialogOpen(false)}>ביטול</Button>
              <Button onClick={handleApplyFilter} variant="contained" color="primary">החל</Button>
            </DialogActions>
          </Dialog>

          {/* דיאלוג מיין */}
          <Dialog open={sortDialogOpen} onClose={() => setSortDialogOpen(false)}>
            <DialogTitle>מיון</DialogTitle>
            <DialogContent>
              <FormControl fullWidth margin="normal">
                <InputLabel>key</InputLabel>
                <Select
                  value={sortKey}
                  label="key"
                  onChange={e => setSortKey(e.target.value as string)}
                >
                  {SORT_KEYS.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>סדר</InputLabel>
                <Select
                  value={sortOrderDialog}
                  label="סדר"
                  onChange={e => setSortOrderDialog(e.target.value as 'asc' | 'desc')}
                >
                  {SORT_OPTIONS.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSortDialogOpen(false)}>ביטול</Button>
              <Button onClick={handleApplySort} variant="contained" color="primary">החל</Button>
            </DialogActions>
          </Dialog>

          {/* הודעות שגיאה/טעינה */}
          {error && (
            <div
              style={{
                padding: '12px',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                border: '1px solid #f5c6cb',
                borderRadius: '4px',
                marginBottom: '20px'
              }}
            >
              שגיאה: {error}
            </div>
          )}

          {/* TablePagination מעל הגריד */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0 12px 0' }}>
            <TablePagination
              component="div"
              count={total}
              page={page - 1}
              onPageChange={handleTablePageChange}
              rowsPerPage={pageSize}
              onRowsPerPageChange={handleTableRowsPerPageChange}
              rowsPerPageOptions={[5, 10, 25, 50, 100]}
              labelRowsPerPage="שורות לעמוד:"
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} מתוך ${count !== -1 ? count : `יותר מ-${to}`}`
              }
              style={{ direction: 'ltr' }}
            />
          </div>

          {/* הגריד של האירועים */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              טוען אירועים...
            </div>
          ) : events.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '16px',
                justifyItems: 'center'
              }}
            >
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onClick={() => navigate(`/event/${event.id}`)}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              לא נמצאו אירועים
            </div>
          )}

          {/* Pagination עגול מתחת לגריד */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '32px 0' }}>
            <Pagination
              count={Math.ceil(total / pageSize)}
              page={page}
              onChange={handlePageChange}
              color="primary"
              showFirstButton
              showLastButton
            />
          </div>
        </section>
      </div>
    </main>
  );
};

export default UserEventsList;