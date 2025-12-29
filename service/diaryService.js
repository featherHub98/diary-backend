
const path =require('path')
const fs = require('fs')
const dbPath = path.join(__dirname,'../data/diary.json')


const addDiary =async(req,res)=>{
        try {
            let {date,diary} = req.body.content;
            console.log(req.body.content)
             fs.readFile(dbPath,'utf-8',(err,data)=>{
                if(!data){
                    return res.status(500).json({message:err})
                }
                let db = JSON.parse(data)
                const newDiary = {
                id: db.diary.length > 0 ? parseInt(db.diary[db.diary.length - 1].id) + 1 : 1,
                date: date,
                diary: diary
                }
                db.diary.push(newDiary)
                fs.writeFile(dbPath,JSON.stringify(db,null,2),(err)=>{
                    if(err){
                        return res.status(500).json({message:err})
                    }
                    return res.status(200).json({message:"Diary added successfully",diary:newDiary})
                })
            })
    } catch (error) {
        
        return res.status(500).json({message:error.message})
    }

}

module.exports={addDiary}