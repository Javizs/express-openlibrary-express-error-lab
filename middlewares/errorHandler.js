export function errorHandler(err,req,res,next){
    const status = err.status || 500;

    res.status(status).json({
        ok:false,
        status:status,
        error: err.message || 'Error de server'
    })
}