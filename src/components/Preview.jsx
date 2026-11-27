import React from 'react';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Preview = ({resumeDetails}) => {
  return (
    <Paper
      elevation={3}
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
          <Button>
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
  );
};

export default Preview;
