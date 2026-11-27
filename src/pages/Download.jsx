import {Divider ,Box, Button ,Container, Stack, Typography, Modal } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper';
import { displayDownloadAPI } from '../services/apiServices';
import Chart from '../components/Chart';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function Download() {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [downloadData, setDownloadData] = useState([])
  console.log(downloadData);
  

  const getAllHistory = async() => {
    try{
      const response = await displayDownloadAPI()
      console.log(response);
      setDownloadData(response.data)
    }
    catch(err){
      console.log(err);      
    }
  }


  useEffect(() => {getAllHistory()}, [])

  return (
    <div>
      <Container>
        <Stack direction='row'>
        <Typography variant='h4' sx={{mx:'20px',mt:'50px'}}>All Downloaded Resume Details</Typography>
        <Button onClick={handleOpen} sx={{color:'white', backgroundColor:'brown' , ml:'500px' , height:'45px', mt:'50px',}}>View in chart</Button>
      </Stack>
      <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              {/* Text in a modal */}
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              <Chart/>
            </Typography>
          </Box>
        </Modal>

      <Typography sx={{mt:'30px'}}>
        Total downloaded resumes from our site is <Box component='span' sx={{color:'brown' , fontWeight:'bold', fontSize:'24px'}}>{downloadData.length}</Box>
      </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '70px',
            mx: { xs: 2, sm: 5, md: '100px' },
            mt: '10px',
            justifyItems: 'center', // Centers the 250px cards inside their grid tracks
            '& > :not(style)': {
              width: 250,
              minHeight: 353,
              height: 'fit-content',
              boxSizing: 'border-box',
            },
          }}
        >
      {
        downloadData.length > 0 ?
        downloadData.map(item => (

          <div>
            <p>Date : {item?.formattedDate}</p>
          <Paper elevation={10}
            sx={{
              flex: '1 1 0',
              minWidth: 0,
              p: 1.5,
              overflowWrap: 'anywhere'
            }}>

          <Typography sx={{ fontSize: '13px', fontWeight: 'bold' }}>
            {item.name}
          </Typography>

          <Typography sx={{ fontSize: '10px' }}>
            Phone: {item.contactNumber}
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            Email: {item.email}
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            LinkedIn: {item.linkedIn}
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            Location: {item.location}
          </Typography>

          <Divider sx={{ my: 1 }} />

          <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
            Professional Summary
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            {item.summary}
          </Typography>

          <Divider sx={{ my: 1 }} />

          <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
            Technical Skills
          </Typography>
          {
            item?.skills?.map(skillItem => (
              <Box
              component='span' sx={{
                  px: 0.75,
                  py: 0.25,
                  ml:'5px',
                  fontSize: '9px',
                  lineHeight: 1.25,
                  border: '1px solid rgba(0, 0, 0, 0.25)',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }}>
                {skillItem}
              </Box>
            ))
          }
          
          <Divider sx={{ my: 1 }} />

          <Typography sx={{ fontSize: '11px', fontWeight: 'bold' }}>
            Education
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            Degree: {item.degree}
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            College: {item.college}
          </Typography>
          <Typography sx={{ fontSize: '10px' }}>
            Year of Graduation: {item.year}
          </Typography>
      </Paper>
      </div>
        ))
        :"No downloads"
      }      
    </Box>
      </Container>
    </div>
  )
}