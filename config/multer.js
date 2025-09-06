import multer from "multer";
import { request } from "node:http";
import path from 'node:path'
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

//local para para armazenar imagens 

const imageStorage = multer.diskStorage({
    destination:(request,file,cb)=>{
        let folder = ''
        if (request.baseUrl.includes('receitas')) {
            folder = 'receita'
        }
        cb(null,path.join(__dirname,`../..public${folder}`))
    },
    filename:(request,file,cb)=>{
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        const fileExtension = path.extname(file.originalname)
        cb(null,file.fieldname + "-" + uniqueSuffix + fileExtension)
    }
})