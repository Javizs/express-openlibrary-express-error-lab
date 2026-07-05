export function notFoundHandler(req,res,next){
    const error = new Error (`Error ruta no encontrada en ${req.originalUrl}`)

    error.status = 404; //NotFound

    next(error);
}