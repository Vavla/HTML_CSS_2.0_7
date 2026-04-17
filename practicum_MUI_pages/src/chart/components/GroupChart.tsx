import { BarChart } from '@mui/x-charts/BarChart';
import { BarSeriesType } from '@mui/x-charts';
import Container from '@mui/material/Container';
import { tGroup } from '../groupdata';
import * as React from 'react';
import SettingChart from './SettingChart';
import { LineChart} from '@mui/x-charts/LineChart';

type ChartProps = {
    data: tGroup;
}

function GroupChart({ data }: ChartProps) {
    const chartSetting = {
         yAxis: [{ 
        label: 'Площадь (тыс км²)',
        valueFormatter: (value: number) => {
            if (value >= 10000) return `${(value / 1000).toFixed(0)}`;
            return value.toString();
        },
    }],
        height: 400,
        margin: { left: 70 },
    };
    const [series, setSeries] = React.useState({
        'Максимальная площадь': true,
        'Средняя площадь': false,
        'Минимальная площадь': false,
        });
    const getCountSeries = () => {
      return Object.entries(series).filter(item => item[1] == true).length
    }
    let seriesY = Object.entries(series)
        .filter(item => item[1] == true)
        .map(item => {
           if (getCountSeries() == 1) return {"dataKey": item[0], "label": item[0], "barLabel": 'value'}
           return {"dataKey": item[0], "label": item[0]} as any
         });
    const [isBar, setIsBar] = React.useState(true);
    return (
        <Container maxWidth="lg">
        {isBar ? <BarChart
          dataset={ data }
          xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
          series={ seriesY }
          slotProps={{
            legend: {
              position: { vertical: 'bottom', horizontal: 'center' },
            },
          }}
          {...chartSetting}
        />
        : <LineChart
        dataset={ data }
        xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
        series={ seriesY}
        slotProps={{
          legend: {
            position: { vertical: 'bottom', horizontal: 'center' },
          },
        }}
        {...chartSetting}
      />}
      <SettingChart series={ series } setSeries={ setSeries } isBar={isBar} setIsBar={setIsBar}/>
      </Container>
    );
}

export default GroupChart;