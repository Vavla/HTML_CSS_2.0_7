import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import BuildCard from "./BuildCard"
import structures from "../../data";
import Box from '@mui/material/Box';

const cardData = [structures[5], structures[0], structures[1], structures[2], structures[3],structures[4],structures[6]]

function Content() {
  return (
    <Container maxWidth="xl">
      <Box 
        sx={{display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 3,
        '@media (max-width: 600px)': {
          gridTemplateColumns: 'repeat(1, 1fr)',
        }}}>
        {cardData.map((item, index) => (
          <Box 
            key={index} 
            sx={{ 
              gridColumn: index === 0 ? 'span 3' : 
                          index === 1 ? 'span 6' : 
                          index === 2 ? '1 / 5' :
                          index === 3 ? '5 / 9' :
                          index === 4 ? '9 / 13' :
                          index === 5 ? '4 / 10' : 
                          '10 / 13',
              '@media (max-width: 600px)': { width: '100%', gridColumn: '1' }
            }}>
           <BuildCard building={ item } index={ index }/>
          </Box>
        ))}
      </Box>
    </Container>
  );
}

export default Content;