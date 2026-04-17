import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack'; 
import Divider from '@mui/material/Divider';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';

type tSeries= {
  'Максимальная площадь': boolean,
  'Средняя площадь': boolean,
  'Минимальная площадь': boolean,
 }
type CheckboxProps = {
  series: tSeries;
  setSeries: React.Dispatch<
    React.SetStateAction<tSeries>
  >;
  isBar: boolean;
  setIsBar: React.Dispatch<
  React.SetStateAction<boolean>
  >;
};

function SettingChart({series, setSeries, isBar, setIsBar}: CheckboxProps) {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSeries({
      ...series,
      [event.target.name]: event.target.checked,
     });
  };
  const handleChartTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsBar(event.target.value === 'bar');
  };
  return (
    <Stack
      direction="row"
      justifyContent="center"
      divider={<Divider orientation="vertical" flexItem />}
      spacing={2}
      sx={{ m: "20px 0" }}
    >
      <FormControl>
        <FormLabel id="label-radio-group">
          Тип диаграммы:
        </FormLabel>
        <RadioGroup
          name="group-radio"
          value={(isBar) ? "bar": "dot"}
          onChange={handleChartTypeChange}
        >
          <FormControlLabel value="bar"
            control={
              <Radio/>
            }
            label="Гистограмма"
          />
          <FormControlLabel value="dot"
            control={
              <Radio/>
            }
            label="Линейная"
          />
        </RadioGroup>
      </FormControl>
      <FormControl>
    <FormControl>
      <FormLabel id="label-checkbox-group">
        На диаграмме показать:
      </FormLabel>
      <FormControlLabel
        control={
          <Checkbox checked={series["Максимальная площадь"] }
          onChange={handleChange}  
          name="Максимальная площадь" />
        }
        label="максимальную площадь" 
      />
      <FormControlLabel
        control={
          <Checkbox checked={series["Средняя площадь"]}
          onChange={handleChange}  
          name="Средняя площадь" />
        }
        label="среднюю площадь" 
      />
      <FormControlLabel
        control={
          <Checkbox checked={series["Минимальная площадь"]}
          onChange={handleChange}
            name="Минимальная площадь" />
        }
        label="минимальную площадь" 
      />
    </FormControl>
    </FormControl>
    </Stack>
  )
}
export default SettingChart;