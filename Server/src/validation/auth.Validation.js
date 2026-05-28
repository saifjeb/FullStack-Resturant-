import joi from "joi"

const registerSchema = joi.object({
    name: joi.string().min(3).required().message({
        "string.base": "should be valid name",
        "string.min": "name must be at least 3 char",
        "any.required": "name must not be null"
    }),
    email: joi.string().required().pattern(new RegExp('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\[a-zA-Z]{2,}$')).message({
        "string.base": "should be valid email", 
        "any.required": "email must not be null",
        "string.pattern.base": "please enter a valid email, contains @ symbol and valid domain like .com"
       
    }),
    password: Joi.string()
        .min(8)
        .regex(/^(?=\S*[a-z])(?=\S*[A-Z])(?=\S*\d)(?=\S*[^\w\s])\S{8,30}$/)
        .required()
        .label("Password")
        .messages({
            "string.min": "Password Must have at least 8 characters",
            "string.pattern.base": "Password must have at least 8 characters, and at least one symbol, one uppercase letter, one lowercase letter, and one number"
        }),
        confirmPassword: Joi.equal(Joi.ref("password"))
})
export default registerSchema