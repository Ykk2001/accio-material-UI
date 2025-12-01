import React from 'react'
import './App.css'
import {Button,Typography} from "@mui/material"
import Header from './Components/Header'
import CourceCard from './Components/CourceCard'
function App() {
  const courseList=[
    {
      image:"https://tse4.mm.bing.net/th/id/OIP.AW723VJqT73pWVaKID1POgHaEK?pid=Api&P=0&h=180",
      heading:'MERN Stack Engineering',
      description:"Lorem ipsum dolor sit amet,consectetur vero commodi"
    },
    {
      image:"https://tse1.mm.bing.net/th/id/OIP.WaCOgSUgMm-RNN1PhMBPWgHaEK?pid=Api&P=0&h=180",
      heading:'Java Backend Engineering',
      description:"Lorem ipsum dolor sit amet,consectetur vero commodi"
    },
    {
      image:"https://tse2.mm.bing.net/th/id/OIP.sPuaJLOPBB26BCTIpvC8BAHaEK?pid=Api&P=0&h=180",
      heading:'Data Analytics',
      description:"Lorem ipsum dolor sit amet,consectetur vero commodi"
    }
  ]
  return (
    <>
      <Header/>

      <div style={{marginTop:'30px'}}>
        <Typography variant='h3' align='center'>
          Welcome to Acciojob
        </Typography>
        <Typography variant='body2' align='center'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae temporibus repellat molestiae est. Quam, quo vitae praesentium necessitatibus debitis dicta beatae magnam corporis repellat dolore laboriosam placeat, veritatis officiis exercitationem.
        </Typography>
      </div>
     
       <Typography variant='h4' align='center' marginTop={"20px"}>Our Amazing Cources</Typography>

     <div style={{ display:'flex',flexWrap:'wrap',justifyContent:'center',paddingBottom:"100px" ,gap:"16px",  marginTop:'30px'}}>
         {courseList.map((cource,index)=>{
          return  <CourceCard key={index} heading={cource.heading} description={cource.heading} image={cource.image} />
         })}  
     </div>

     <footer style={{position:'fixed',bottom:'0px',display:'flex',marginLeft:"600px"}} >
      <Typography  >Made By Yogesh Khatake</Typography>
     </footer>
      
    </>
  )
}

export default App
