import React, { useEffect, useState } from 'react'
import Preview from '../components/Preview'
import {Paper , Box , Button , Stack, Typography, Divider} from '@mui/material';
import { useParams } from 'react-router-dom';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import Edit from '../components/Edit';
import { downloadResumeAPI, uploadToCloudinary, viewResumeAPI } from '../services/apiServices';
import html2canvas from 'html2canvas'
import { jsPDF } from "jspdf";

export default function View() {

  const {id} = useParams()
  
  const [resumeDetails, setResumeDetails] = useState({})
  // console.log(resumeDetails);

  const getAResume = async(id) => {
    try{
      const response = await viewResumeAPI(id)
      // console.log(response);
      setResumeDetails(response.data)
    }
    catch(err){
      console.log(err);
    }
  }

  // const downloadCV = async() => {
  //   try{
  //     const response = await downloadResumeAPI(resumeDetails)
  //     console.log(response);      
  //     if(response.status === 201){
  //       alert("Resume Downloaded...")
  //     }
  //   }
  //   catch(err){
  //   }
  // }

  const downloadPDF = async() => {
    const canvas = await html2canvas(document.getElementById('pdf'), {scale: 3})
    console.log(canvas);    
    
    //canvas to image

    const imageURL = canvas.toDataURL('image/png')
    console.log(imageURL);


    //creating pdf formate
    const pdf = new jsPDF("p", "mm", "a4")

    //define width and heigth
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    //add image to pdf
    pdf.addImage(imageURL, 'PNG', 0, 0, pdfWidth, pdfHeight)

    //save to pdf
    pdf.save(`${resumeDetails.name} Resume.pdf`)

    const timeZone = new Date()
    console.log(timeZone);

    const formattedDate = `${timeZone.toLocaleDateString()}, ${timeZone.toLocaleTimeString()}`
    console.log(formattedDate);

    try{
      const response = await uploadToCloudinary(imageURL)
      console.log(response);

      //save to download
      const result = await downloadResumeAPI({...resumeDetails,
        //add new id
        id:Date.now(),
        resumeId:resumeDetails.id,
        formattedDate,
        imageURL:response.secure_url
      })
      console.log(result);
      
    }
    catch(err){
      console.log(err);      
    }
  }
  

  useEffect(() => {
    getAResume(id)
  },[])

  return (
    <div>
      <Box sx={{
      width: '100%',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      p: 0.75,
      overflow: 'hidden',
    }}>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          width: '100%',
          maxWidth: '760px',
          justifyContent: 'center',
          alignItems:"center",
          mb: 2,
        }}
      >
        <Button onClick={downloadPDF} variant="text" sx={{ color: 'brown', minWidth: 0 }}>
          <DownloadIcon/>
          Download CV
        </Button>
        {/* <Button variant="text" sx={{ color: 'brown', minWidth: 0 }}> */}
          {/* <EditIcon sx={{color:'brown', mr:-0.5}}/> */}
            <Edit resumeDetails={resumeDetails} setResumeDetails={setResumeDetails}/>
        {/* </Button> */}
        <Button variant="text" sx={{ color: 'brown', minWidth: 0 }}>
          <KeyboardDoubleArrowLeftIcon/>
          Home
        </Button>
      </Stack>

      <Paper
      elevation={3}
      id="pdf"
      sx={{
        width: '100%',
        maxWidth: 460,
        p: 3.5,
        bgcolor: '#ffffff',
        borderRadius: 1,
        fontFamily: 'serif',
      }}
    >
      {/* Header & Contact Info */}
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {resumeDetails?.name}
      </Typography>

      <Stack spacing={0.5} sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
        <Typography variant="body2">Number: {resumeDetails?.contactNumber}</Typography>
        <Typography variant="body2">Email: {resumeDetails?.email}</Typography>
        <Typography variant="body2">Linked In: {resumeDetails?.linkedIn}</Typography>
        <Typography variant="body2">GitHub: {resumeDetails?.gitHub}</Typography>
        <Typography variant="body2">Location: {resumeDetails?.location}</Typography>
      </Stack>

      <Divider sx={{ bgcolor: 'black', my: 2 }} />

      {/* Professional Summary */}
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        Professional Summary
      </Typography>
      <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
        {resumeDetails?.summary} 
      </Typography>

      <Divider sx={{ bgcolor: 'black', my: 2 }} />

      {/* Technical Skills */}
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        Technical Skills
      </Typography>
      {
        resumeDetails?.skills?.map(item => (
          <Button key={item} sx={{color:'black'}}>
            {item}
          </Button>
        ))
      }

      <Divider sx={{ bgcolor: 'black', my: 2 }} />

      {/* Education */}
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        Education
      </Typography>
      <Stack spacing={0.5}>
        <Typography variant="body2" fontWeight={600}>
          {resumeDetails?.degree}
        </Typography>
        <Typography variant="body2">
          {resumeDetails?.college}
        </Typography>
        <Typography variant="body2">
          {resumeDetails?.year}
        </Typography>
      </Stack>
    </Paper>

    </Box>
    </div>
  )
} 