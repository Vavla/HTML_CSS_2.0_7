import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import React from 'react';
import {Link} from 'react-router-dom';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
    borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
    border: '1px solid',
    borderColor: theme.palette.divider,
    padding: '8px 12px',
  }));

interface ComponentProps {
    active: string;
}

function Navbar({ active } : ComponentProps) {
    const [open, setOpen] = React.useState(false);
    const toggleDrawer = (newOpen:boolean) => () => { setOpen(newOpen); };
    return (
        <AppBar      
          position="static"
          sx={{
            boxShadow: 0,
            bgcolor: 'transparent',
            mt: '28px',
          }}
        >
            <Container maxWidth="xl">
            <StyledToolbar>
                <Typography variant="h6" sx={{ color: '#5d8aa8' }}>
                Города Китая
              </Typography>
              <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Link to="/">
                <Button variant= {active == '1' ? "contained": "text"} color="info" size="medium">
                  Главная
                </Button></Link>
                <Link to="/list"><Button variant= {active == '2' ? "contained": "text"} color="info" size="medium">
                  Список городов
                </Button></Link>
                <Link to="/chart"><Button variant= {active == '3' ? "contained": "text"} color="info" size="medium">
                  Диаграммы
                </Button></Link>
              </Box>
              <Box sx={{ display: { xs: 'flex', md: 'none' }}}>    
                <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                  <MenuIcon />
                </IconButton>              
                <Drawer
                  anchor="top"
                  open={ open }
                  onClose={toggleDrawer(false)}
                >
                  <MenuList>               
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <IconButton onClick={toggleDrawer(false)}>
                       <CloseRoundedIcon />
                      </IconButton>
                    </Box>
                    <Link to="/" style={{ textDecoration: 'none' }}>
                    <MenuItem selected={active == '1' ? true: false}
                                sx={{
                                    '&.Mui-selected': {
                                      color:"info",
                                      backgroundColor:'info.main'
                                    },
                                    '&.Mui-selected:hover': {
                                      backgroundColor: 'info.main'
                                    },
                                    '&:hover': {
                                      color:"info",
                                      backgroundColor:'#a5c6db'}
                                    }}> Главная </MenuItem>
                                    </Link>
                                  <Link to="/list" style={{ textDecoration: 'none'}}>
                                    <MenuItem selected={active == '2' ? true: false}
                                    sx={{'&.Mui-selected': {
                                      color:"info",
                                      backgroundColor:'info.main'
                                    },
                                    '&.Mui-selected:hover': {
                                      backgroundColor: 'info.main'
                                    },
                                    '&:hover': {
                                      color:"info",
                                      backgroundColor:'#a5c6db'
                                    }}}>Список городов</MenuItem>
                                  </Link>
                   <Link to="/chart" style={{ textDecoration: 'none'}}><MenuItem selected={active == '3' ? true: false}
                                sx={{'&.Mui-selected': {
                                    color:"info",
                                    backgroundColor:'info.main'
                                  },
                                  '&.Mui-selected:hover': {
                                    backgroundColor: 'info.main'
                                  },
                                  '&:hover': {
                                    color:"info",
                                    backgroundColor:'#a5c6db'
                                  }}}>Диаграммы</MenuItem></Link>  
                  </MenuList>
                </Drawer>     
              </Box>
            </StyledToolbar>
          </Container>  
        </AppBar>
    );
}
export default Navbar;