import React, { useRef } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import Stack from '@mui/material/Stack';
import EditIcon from '@mui/icons-material/Edit';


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
  overflowY:'auto',
  maxHeight:'85vh',
  overflowX:'hidden'
};



export default function Edit({resumeDetails, setResumeDetails}) {

  // console.log(resumeDetails);
  
  const skillRef = useRef()
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const addSkill = (skills) => {
    console.log(skills);

    if(skills){
      const result = resumeDetails?.skills?.some(item => item.includes(skills))

      if(result){
        alert("Skills already exists")
      }
      else{
        alert("Added")
          setResumeDetails({...resumeDetails, skills:[...(resumeDetails?.skills || []), skills]})
      }
      skillRef.current.value = ""
    }
    else{
      alert('Invalid')
    }
  }

  const removeSkill = (skills) => {
    console.log(skills);
    setResumeDetails({
      ...resumeDetails, 
      skills:(resumeDetails?.skills?.filter((item) => item != skills))}) 
    alert("Removed Successfully")
  }

  return ( 
    <div>
      <div>
          <Button
            startIcon={<EditIcon />}
            sx={{ color: 'brown', minWidth: 0, px: 0.5, gap: 0 }}
            onClick={handleOpen}
          >
            Edit
          </Button>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        
      >
        <Box sx={style}>
          <Typography sx={{width:'100%', backgroundColor:'brown', color:'beige', p:'4px', height:'30px', pt:'10px', pl:'10px'}}>
            Edit Resume Details
          </Typography>

          <Typography variant="h5" fontWeight={700} sx={{my:'9px'}}>
            Basic Information
          </Typography>

          <TextField
            onChange={(e) => setResumeDetails({...resumeDetails, name: e.target.value})}
            value={resumeDetails.name}
            fullWidth
            id="full-name"
            label="Full Name"
            variant="standard"
          />
          <TextField
            onChange={(e) => setResumeDetails({...resumeDetails, location: e.target.value})}
            value={resumeDetails.location}
            fullWidth
            id="location"
            label="Location"
            variant="standard"
          />
          <TextField
            onChange={(e) => setResumeDetails({...resumeDetails, jobTitle: e.target.value})}
            value={resumeDetails.jobTitle}
            fullWidth
            id="job-title"
            label="Job Title"
            variant="standard"
          />
          
          <Typography variant="h5" fontWeight={700} sx={{my:'9px'}}>
              Contact Details
            </Typography>
            <TextField
              onChange={(e) => setResumeDetails({...resumeDetails, email: e.target.value})}
              value={resumeDetails.email}
              fullWidth
              id="email"
              label="Email"
              type="email"
              variant="standard"
            />
            <TextField
              onChange={(e) => setResumeDetails({...resumeDetails, contactNumber: e.target.value})}
              value={resumeDetails.contactNumber}
              fullWidth
              id="contact-number"
              label="Contact Number"
              variant="standard"
            />
            <TextField
              onChange={(e) => setResumeDetails({...resumeDetails, linkedIn: e.target.value})}
              value={resumeDetails.linkedIn}
              fullWidth
              id="linkedin-link"
              label="LinkedIn Link"
              variant="standard"
            />
            <TextField
              onChange={(e) => setResumeDetails({...resumeDetails, gitHub: e.target.value})}
              value={resumeDetails.gitHub}
              fullWidth
              id="github-link"
              label="GitHub Link"
              variant="standard"
            />

            <Typography variant="h5" fontWeight={700} sx={{my:'9px'}}>
              Education Details
            </Typography>
             <TextField
                onChange={(e) => setResumeDetails({...resumeDetails, degree: e.target.value})}
                value={resumeDetails.degree}
                fullWidth
                id="bachelors-degree"
                label="Bachelors Degree"
                variant="standard"
              />
              <TextField
                onChange={(e) => setResumeDetails({...resumeDetails, college: e.target.value})}
                value={resumeDetails.college}
                fullWidth
                id="college-name"
                label="College/University Name"
                variant="standard"
              />
              <TextField
                onChange={(e) => setResumeDetails({...resumeDetails, year: e.target.value})}
                value={resumeDetails.year}
                fullWidth
                id="graduation-year"
                label="Year Of Graduation"
                variant="standard"
              />

              <TextField sx={{width:'150px', mr:'40px', mt:'20px'}} inputRef = {skillRef} id='standard-basic'/>
              
              <Button onClick={() => addSkill(skillRef.current.value)} variant='outlined' sx={{width:'10px', height:'55px', color:'white', backgroundColor:'brown', mr:'40px', mt:'20px'}}>Add</Button>

            <h2>Technical Skills</h2>
              {
                resumeDetails?.skills?.map((item)=> (
                  <Button onClick={() => removeSkill(item)} sx={{color:'black' 
                  }}>{item} <Box component="span" sx={{mx:'9px', color:'red'}}>x</Box> </Button>
                ))
              }

          <Button sx={{mx:'160px', mt:'10px', border:'1px solid brown', color:'white', backgroundColor:'brown'}}>SAVE</Button>
        </Box>
      </Modal>
    </div>
  );

}
