import cities from "../table";
import { DataGrid, GridRowsProp, GridColDef } from "@mui/x-data-grid";
import { ruRU } from '@mui/x-data-grid/locales';
import Container from '@mui/material/Container';

function CitiesGrid() {
    
  const rows: GridRowsProp = cities;
  const columns: GridColDef[] = [
    { field: 'Название', headerName: 'Название'},
    { field: 'Возраст города'},
    { field: 'Климат'},
    { field: 'Высота над морем, м',},
    { field: 'Площадь' },
    { field: 'Численность населения'},
    { field: 'Административная единица'},
    { field: 'Средняя зарплата'},
    { field: 'Индекс стоимости жизни',},
    { field: 'Преобладающие сферы экономики' },
    { field: 'Диалект'},
    { field: 'Достопримечательности'},
  ];

  return (
    <Container maxWidth="lg" sx={{height: '700px', mt: '20px'}}>
    <DataGrid
      localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
      rows={rows}
      columns={columns}
      showToolbar={true}
     />
     </Container>
   );
}
export default CitiesGrid;