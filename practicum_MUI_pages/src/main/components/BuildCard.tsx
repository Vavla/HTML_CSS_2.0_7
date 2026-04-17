import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

interface ComponentProps {
    building: {
        img: string | null, 
        title: string, 
        description: string[],
    };
    index: number;
  }

const StyledTypography = styled(Typography)(() => ({
    color: 'text.secondary',
    textAlign: 'justify',
    margin: '15px'
  }));

function BuildCard({ building, index} : ComponentProps) {

    return (
      <Card sx={{  display: 'flex', height: '100%', flexDirection: {xs: 'column', md: index === 2 || index === 3 || index === 4 ? 'column': 'row' }}}>
        {building.img && building.img !== null && <CardMedia
            component="img"
            alt={ building.title }
            image={ building.img }
            sx={{ 
                order: index % 2 === 0 || index ===  5 ? 1 : index === 2 || index === 4? -2: -1,
                width: {xs: '100%', md: index === 2 || index === 3 || index === 4 ? '100%': '40%'},
                height: '100%',
                objectFit: 'cover'
            }}
        />}
        <Box sx={{ order: index % 2 === 0 || index ===  5 ? -1 : 1 }}>
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography gutterBottom variant="h5" >
              { building.title }
            </Typography>
            { building.description.map((item, ind) => (
               <StyledTypography key={ind}>
                <Typography  variant="body2">    
                { item }
              </Typography>
              </StyledTypography>
            ))}
          </CardContent>
          {index != 2 && index !=  4 && index != 3 && <CardActions sx={{ order: index === 2 || index ===  4 || index === 1 ? -1 : 1, justifyContent: index === 2 || index ===  4 || index === 1 ? 'start' : 'end' }} >
            <Button size="small">Подробнее</Button>
          </CardActions>}
        </Box>
        {(index === 2 || index ===  4 || index === 3 ) && <CardActions sx={{ 
          justifyContent: index % 2 == 0 ? 'flex-start': 'flex-end',
          mt: 'auto',
          order: 3
        }}>
          <Button size="small">Подробнее</Button>
        </CardActions>}
      </Card>
    )
}

export default BuildCard;