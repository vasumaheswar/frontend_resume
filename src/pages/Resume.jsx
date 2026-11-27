import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import React from 'react'
import DescriptionIcon from '@mui/icons-material/Description';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { Link } from 'react-router-dom';

export default function Resume() {
  return (
    <div>

      <Typography 
      component="h2"
        sx={{
          color: '#252a2e',
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' },
          fontWeight: 700,
          textAlign: 'center',
          mb: { xs: 3, md: 4 },
          mt:'25px',
          fontSize:'30px'
        }}>
        Create an ATS Friendly Resume in Minutes with AI 
      </Typography>

      <Stack>
        <Box
            sx={{
            display: 'flex',
            flexWrap: 'wrap',
            mx:'100px',
            mt:'20px',
            gap:'70px',
            '& > :not(style)': {
              m: 1,
              width: 420,
              height: 190,
            },
            ml:'160px'
          }}>
            <Paper elevation={'6'}
              sx={{textAlign:'center',
                pt:'60px'
              }}>
              <DescriptionIcon fontSize='large' sx={{color:'#6044ff'}}/>
              <Typography sx={{fontWeight:'bold', mb:'10px', fontSize:'20px'}}>Add Your Details </Typography> 
              <Typography>Our AI will genetrate Skills & Summary</Typography>
              <Typography sx={{fontWeight:'bold', mt:'10px'}}>Step 1</Typography>
            </Paper>


            <Paper elevation={'6'} 
              sx={{textAlign:'center',
                pt:'60px'
              }}>
              <FileDownloadIcon fontSize='large' sx={{color:'#720d24'}}/>
              <Typography sx={{fontWeight:'bold', mb:'10px', fontSize:'20px'}}>Download Your Resume</Typography>
              <Typography>Download CV as PDF adn start applying</Typography>
              <Typography sx={{fontWeight:'bold', mt:'10px'}}>Step 2</Typography>
            </Paper>
        </Box>
      </Stack>
      <Link to={'/info'}>
        <Button 
          sx={{backgroundColor:'brown',
          color:'white',
          borderRadius:'10px',
          ml:'578px',
          mt:'20px'
        }}>
          LET'S START
        </Button>
      </Link>


    </div>
  )
}
