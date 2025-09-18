import multer from "multer";
import path from "path"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const imageStorage = multer.diskStorage({
    destination:(req,file,cb) =>{
        let folder = ""

        if (req.baseUrl.includes("receita")) {
            folder = "receita"
        }

        cb(null,path.join(__dirname,`../public/${folder}`))
    },
    filename:(req,file,cb) =>{
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
        const fileExtension = path.extname(file.originalname)

        cb(null,file.fieldname + "-" + uniqueSuffix + fileExtension)
    }
})