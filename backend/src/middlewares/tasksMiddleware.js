const validateBody = (request, response, next) => { //funcao valida requisição
    const { body } = request;

    //title é obrigatório
    if (body.title == undefined){
        return response.status(400).json({message: 'TITTLE REQUIRED'});
    }

    if (body.title == ''){
        return response.status(400).json({message: 'TITTLE REQUIRED'});
    }
    next(); //tudo ok? next middleware


};


module.exports = {
    validateBody,
};