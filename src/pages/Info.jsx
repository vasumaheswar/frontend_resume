import { Box, Stack } from '@mui/material'
import React from 'react'
import ResumeInput from '../components/ResumeInput'
import Preview from '../components/Preview'
import { useState } from 'react'

export default function Info() {

  const [resumeDetails, setResumeDetails] = useState({
    name:'',
    location:'',
    jobTitle:'',
    email:'',
    contactNumber:'',
    linkedIn:'',
    gitHub:'',
    degree:'',
    college:'',
    year:'',
    skills:[],
    summary:''
  })

  return (
    <div>
      <Stack direction="row"
        sx={{
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between',
          px:'30px'
        }}>

        <Box sx={{
          width:'550px',
          pt:'10px'
        }}>
          <ResumeInput resumeDetails = {resumeDetails} setResumeDetails = {setResumeDetails}/>
        </Box>

        <Box sx={{
          width:'520px',
          pt:'20px'
        }}>
          <Preview resumeDetails = {resumeDetails}/>
        </Box>

      </Stack>
    </div>
  )
}
