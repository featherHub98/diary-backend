const express = require('express')
const app = express()
const diaryService = require('../service/diaryService')


app.post('/diary', async (req,res)=>{
   
   try {
    
    await diaryService.addDiary(req,res);

   } catch (error) {
    
   }
})


module.exports = app