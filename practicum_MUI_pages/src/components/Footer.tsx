import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { styled } from '@mui/material/styles';

const StyledTypography = styled(Typography)(() => ({
    color: 'text.secondary',
    fontStyle: 'italic'
  }));

function Footer() {
    return (
        <Container maxWidth="xl" sx={{mt: 4, mb: 2, px: { xs: 0.5, sm: 1, md: 2 }}}>
            <Box sx={{ height: 100 }}>
                <StyledTypography>
                <Typography>
                    Автор сайта: Власова Валерия, Б9123-09.03.04
                </Typography>
                </StyledTypography>
            </Box>
        </Container>
    )
}

export default Footer;