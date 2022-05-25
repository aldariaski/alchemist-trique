import joi from "joi"

export const object = (keys: joi.PartialSchemaMap<any>) => joi.object().keys(keys)
export const string = joi.string().trim()
export const boolean = joi.boolean()