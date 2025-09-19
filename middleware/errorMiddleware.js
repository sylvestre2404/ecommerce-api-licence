module.exports = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Il y a eu une erreur !');
};