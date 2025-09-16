const errorMiddleware = (err, req, res, next) => {
    try {
        let error = {...err};

        error.message = err.message;

        console.error(err);

        if(err.name === 'CastError') {
            const message = `Resource not found with id ${err.value}`;
            error = new Error(message);
            error.statusCode = 404;
        }

        if(err.code === 11000) {
            const message = `Resource already exists with value ${err.value}`;
            error = new Error(message);
            error.statusCode = 400;
        }

        if(err.name === 'ValidationError') {
            const message = Object.values(err.errors).map(value => value.message).join(', ');
            error = new Error(message);
            error.statusCode = 400;
        }

        res.status(error.statusCode || 500).json({
            success: false,
            error: {
                message: error.message || 'Something went wrong',
            }
        });
    } catch (error) {
        next(error);
    }
}

export default errorMiddleware;
