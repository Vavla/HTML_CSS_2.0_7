import Typography from "@mui/material/Typography";
import structures from "../data";
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { useParams, Link } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import Grid from "@mui/material/Grid";
import Navbar from "../components/Navbar";
import {Fade} from "@mui/material";

const StyledTypography = styled(Typography)(() => ({
    color: 'text.secondary',
    textAlign: 'justify',
    margin: '15px'
  }));

function City () {
    const { index } = useParams();
    return (
    <Fade in={true} timeout={1000}>
    <div>
    <Navbar active="1"/>
    <Typography  variant="body2" component="span" sx={{display: 'inline-block', marginLeft: '24px', marginTop: '20px', color: 'primary.main', fontSize: '18px'}} >    
        <Link to="/" style={{ textDecoration: 'none' }}>{ 'ГЛАВНАЯ '} </Link>
    </Typography>
    <Typography  variant="body2" component="span" sx={{display: 'inline-block',marginLeft: '10px', marginTop: '20px', fontWeight: 'bold' }}>    
            { ' > ' + structures[Number(index)].title } 
    </Typography>
    <Container maxWidth="lg" sx={{height: '700px', mt: '20px'}}>
        
        <Typography gutterBottom variant="h5"  sx={{ textAlign: 'center',color: 'text.secondary' }}>{structures[Number(index)].title}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', maxHeight: '350px'}}>
            <img 
            srcSet={ structures[Number(index)].img }
            src={ structures[Number(index)].img }
            alt={ structures[Number(index)].title }
            loading="lazy"
            style={{ 
                width: '100%', 
                height: 'auto',
                maxWidth: '600px',
                objectFit: 'contain'
            }}
            />
        </Box>
        <Grid container spacing={2}>
            
            { structures[Number(index)].description.map((item, ind) => (
                <Grid size={{ xs: 12, md: 12/structures[Number(index)].description.length }} key={ind}>
                    <StyledTypography key={ind}>
                    <Typography  variant="body2" component="span">    
                    { item }
                </Typography>
                </StyledTypography>
                </Grid>
                ))}
        
        </Grid>
    </Container>
    </div></Fade>
   );
}

export default City;