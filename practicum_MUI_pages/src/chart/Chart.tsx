import Navbar from "../components/Navbar";
import GroupGrid from "../chart/components/GroupGrid";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import {administrativeUnits,salaryGroups} from "./groupdata";
import * as React from 'react';
import GroupChart from "./components/GroupChart";
import Footer from "../components/Footer";

type tSelect = "Административная единица" | "Средняя зарплата";

function Chart(){
    const [group, setGroup] = React.useState<tSelect>("Административная единица");
    
    const handleChange = (event: SelectChangeEvent) => {
        setGroup(event.target.value as tSelect);
    }
    const setTypeChart = () =>{
        return group === 'Средняя зарплата' ? salaryGroups : administrativeUnits;
    }
    return (
    <div>
        <Navbar active="3"/>
        <Box sx={{ width:"200px", m:"20px auto" }}>
        <FormControl fullWidth>
          <InputLabel> Группировать по </InputLabel>
            <Select
              id="select-group"
                value={ group }
                label="Группировать по"
                onChange={ handleChange }
            >
              <MenuItem value="Административная единица"> Административной единице </MenuItem>
              <MenuItem value="Средняя зарплата"> Средней зарплате </MenuItem>
            </Select>
          </FormControl>
      </Box>
        <GroupChart data={setTypeChart()}/>
        <GroupGrid data={setTypeChart()}/>
        <Footer/>
    </div>
    );
}
export default Chart;