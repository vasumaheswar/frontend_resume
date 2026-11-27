import React, { useEffect, useState } from 'react'
import { Button, Container, Typography } from '@mui/material'
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import { deleteResumeAPI, displayResumeAPI } from '../services/apiServices';

// function createData(name, calories, fat, carbs, protein) {
//   return { name, calories, fat, carbs, protein };
// }

// const rows = [
//   createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
//   createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
//   createData('Eclair', 262, 16.0, 24, 6.0),
//   createData('Cupcake', 305, 3.7, 67, 4.3),
//   createData('Gingerbread', 356, 16.0, 49, 3.9),
// ];

export default function Saved() {

  const [allResume, setAllResume] = useState([])
  

  const getAllResume = async() => {
    try{
      const response = await displayResumeAPI()
      console.log(response);
      setAllResume(response.data)
    }
    catch(err){
      console.log(err);
    }
  }

  useEffect(() => {getAllResume()}, [])

  const deleteResume = async(id) => {
    try{
      const response = await deleteResumeAPI(id)
      console.log(response);
      if(response.status === 200){
        alert("Delete Successfull")
      }
      getAllResume()
    }
    catch(err){
      console.log(err);
    }
  }



  return (
    <div>
      <Typography variant='h3' sx={{textAlign:'center', mt:'40', mb:'10px'}}>
        All Saved Resumes
      </Typography>

      <Container>
        <Typography variant='p' sx={{textAlign:'center'}}>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi perferendis officiis porro? Aspernatur, impedit, temporibus ex nam quod magnam atque voluptas laudantium esse tempora sed corporis. Dolores eos doloremque officiis!
          Veritatis, laborum! Reiciendis modi tempora.
        </Typography>

        <TextField placeholder='Enter Job Title' sx={{width:'100%', my:'10px', position:'relative'}} size='small'/>
        <SearchIcon sx={{position:'absolute', right:'80px', top:'192px'}}/>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell align="left">Resume</TableCell>
                <TableCell align="left">Job Role</TableCell>
                <TableCell align="left">...</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {
                allResume.length > 0 ?
                allResume.map(item => (
                <TableRow
                  key={item.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {item.id}
                  </TableCell>
                  <TableCell align="left"> <Link to={`/resume/${item.id}`}>{item.name}</Link></TableCell>
                  <TableCell align="left">{item.jobTitle}</TableCell>
                  <TableCell align="left"><Button onClick={() => deleteResume(item.id)} sx={{color:'black'}}>Delete</Button></TableCell>
                </TableRow>
                ))
                :'No data'
              }
            </TableBody>
          </Table>
        </TableContainer>
      </Container>


      

    </div>
  )
}
