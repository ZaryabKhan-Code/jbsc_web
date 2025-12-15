/**
 * @auther Ahsan Ali
 * @purpose user controller
 */
const BaseController = require('./base.controller');

const http_response = require('../helpers/http_response')
const bcrypt = require('bcryptjs');

// models
const User = require('../models/user');

class UserController extends BaseController {
    constructor() {
        super(User);
    }

    /**
     * edit/show user
     * @param {*} req 
     * @param {*} res 
     * @returns 
     */
    async edit(req, res) {
        try {
            let data = await User.findById(req.params.id).select('-password');

            if (!data) return http_response.notFound(res, 'not found any data')

            return http_response.success(res, data)
        } catch (err) {
            return http_response.error(res, err.message)
        }
    }

    /**
     * update user
     * @param {*} req 
     * @param {*} res 
     * @returns 
     */
    async update(req, res) {
        try {
            const body = req.body;

            if (!req.query.id) return http_response.validationError(res, 'ID is required');

            let data = await User.findById(req.query.id);
            if (!data) return http_response.validationError(res, 'Invalid ID')
            console.log(body.password);
            if (body.password) {
                // generate a salt and hash the password
                const salt = await bcrypt.genSalt(10);
                body.password = await bcrypt.hash(body.password, salt);
            }

            Object.assign(data, body);
            await data.save();

            return http_response.success(res, data)
        } catch (err) {
            return http_response.error(res, err.message)
        }
    }
}

module.exports = new UserController();
