import {getexternalbook} from '../services/books.services.js';
import {getexternalbookid} from '../services/books.services.js';

export async function getbook(req,res,next){
    try{
        const book = await getexternalbook();
        res.status(200).json({
            ok:true,
            data:book
        });
    }catch(error){
        next(error);
    }
    
}

export async function getbookid(req,res,next){

    try{
        const workId = req.params;
        if (!workId){
            throw new Error('Introduce un workId', 400)
        }

        const book = await getexternalbookid(workId);

        if(!book){
            const error = new Error(' libro no encontrado');
            error.status = 404; //Not Found
            return next(error);
        }

        res.status(200).json({
            ok:true,
            data:book
        })
    }catch(error){
        next(error);
    }


}