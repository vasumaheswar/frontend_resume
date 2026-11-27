import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import jobRole from '../assets/jobRole.json'
import summaries from '../assets/summaries.json'
import jobSkills from '../assets/jobSkills.json'
import { addResumeAPI } from '../services/apiServices';
import { useNavigate } from 'react-router-dom';


const steps = [
  'Basic Information',
  'Contact Details',
  'Education Details',
  'Review & Submit',
];

export default function ResumeInput({resumeDetails, setResumeDetails}) {

  const navigate = useNavigate()

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = React.useCallback((step) => {
    return step === 1;
  }, []);

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setSkipped(new Set());
  };

  const previousActiveStepRef = React.useRef(activeStep);
  const resetButtonRef = React.useRef(null);
  const nextButtonRef = React.useRef(null);

  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === steps.length) {
      resetButtonRef.current?.focus();
      return;
    }
    if (activeStep === 0 && previousActiveStep === steps.length) {
      nextButtonRef.current?.focus();
      return;
    }
    if (isStepOptional(previousActiveStep) && !isStepOptional(activeStep)) {
      nextButtonRef.current?.focus();
    }
  }, [activeStep, isStepOptional]);

  const renderStepsContent = (stepsCount) => {
    switch (stepsCount) {
      case 0:
        return (
          <Stack spacing={2}>
            <Typography variant="h5" fontWeight={700}>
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
            {/* <TextField
              onChange={(e) => setResumeDetails({...resumeDetails, jobTitle: e.target.value})}
              value={resumeDetails.jobTitle}
              fullWidth
              id="job-title"
              label="Job Title"
              variant="standard"
            /> */}
            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="demo-simple-select-standard-label">Job Role</InputLabel>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={resumeDetails.jobTitle}
                onChange={(e) => setResumeDetails({...resumeDetails, jobTitle: e.target.value})}
              >
                {
                  jobRole.jobRoles.map(item => (
                    <MenuItem value={item}>
                      <em>{item}</em>
                    </MenuItem>
                  ))
                }
              </Select>
            </FormControl>
          </Stack>
        );

      case 1:
        return (
          <Stack spacing={2}>
            <Typography variant="h5" fontWeight={700}>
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
          </Stack>
        );

      case 2:
        return (
          <Stack spacing={2}>
            <Typography variant="h5" fontWeight={700}>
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
          </Stack>
        );

      case 3:
        return (
          <Box sx={{ py: 2 }}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Review &amp; Submit
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Our AI will generate skills &amp; summary according to your job role.
            </Typography>
          </Box>
        );

      default:
        return null;
    }
  }; 

  const handleSkillsAndSummary = () => {
    setResumeDetails({...resumeDetails, skills: jobSkills[resumeDetails.jobTitle], summary: summaries[resumeDetails.jobTitle]})
    handleNext()
  }

  const handleAddResume = async() => {
    try{
      const response = await addResumeAPI(resumeDetails)
      // console.log(response);

      if(response.status === 201){
        alert("Resume added successfully")
        const resumeId = response.data.id

        setTimeout(() => {
          navigate(`/resume/${resumeId}`)
        }, 2000)
      }
    }
    catch(err){
      console.log(err); 
    }
  }

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 650,
        px: { xs: 2, md: 4 },
        py: 2,
      }}
    >
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>

      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 3, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button variant="contained" onClick={handleAddResume} ref={resetButtonRef}>
              Finish
            </Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 2.5, mb: 1 }}
          >
            Step {activeStep + 1}
          </Typography>

          <Box sx={{ minHeight: 245 }}>{renderStepsContent(activeStep)}</Box>

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 3 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            {activeStep === steps.length - 1 ? (
              <Button variant="contained" onClick={handleSkillsAndSummary}>
                Generate AI Skills and Summary
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                ref={nextButtonRef}
              >
                Next
              </Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
