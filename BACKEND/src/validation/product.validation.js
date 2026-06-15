import Joi from 'joi';

export const productAddSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().required(),
  cetagory: Joi.string().required(),
  stock: Joi.number().required(),  
});         
