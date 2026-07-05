import express from 'express';
import router from './routes/books.routes.js';
import{notFoundHandler} from './middlewares/notFoundHandler.js';
import{errorHandler} from './middlewares/errorHandler.js';
const app = express();
app.get('/',(req,res)=>{
    res.status(200).json({
        ok:true,
        message:'Api funcional'
    })
})
app.use('/api/books',router);
app.use(notFoundHandler);
app.use(errorHandler);



app.listen(3000,()=> {
    console.log('Servicio levantado en: http://localhost:3000');
});