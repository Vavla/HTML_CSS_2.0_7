import { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ArrowBackIos from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import {Link} from 'react-router-dom';
import structures from "../../data";


const imgData=structures.slice(0,-2);

function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imgData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + imgData.length) % imgData.length);
  };

  if (!imgData || imgData.length === 0) {
    return <Typography>Нет изображений</Typography>;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ position: 'relative', height: 500, m: '20px auto' }}>
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          {imgData[currentIndex]?.img && imgData[currentIndex].img !== null &&
          <Link key={currentIndex} to={ "/city/" + currentIndex} style={{
            display: 'flex',
            height: '100%',
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center'
          }}><img
            src={imgData[currentIndex].img}
            alt={imgData[currentIndex].title}
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain'
            }}
        /></Link>}
        <Typography
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: 'rgba(0,0,0,0.6)',
            color: 'white',
            p: 2,
            textAlign: 'left'
          }}
        >
          {imgData[currentIndex].title}
        </Typography>
        
        <IconButton
          onClick={handlePrev}
          sx={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
          }}
        >
          <ArrowBackIos />
        </IconButton>
        
        <IconButton
          onClick={handleNext}
          sx={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
          }}
        >
          <ArrowForwardIos />
        </IconButton>

        <Box sx={{ position: 'absolute', bottom: 10, left: 0, right: 0, textAlign: 'center'}}>
          {imgData.map((_, idx) => (
            <Box
              key={idx}
              onClick={() => setCurrentIndex(idx) }
              sx={{
                display: 'inline-block',
                width: 10,
                height: 10,
                borderRadius: '50%',
                margin: '0 5px',
                bgcolor: idx === currentIndex ? 'white' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                '&:hover': { bgcolor: 'white' }
              }}
            />
          ))}
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default Gallery;