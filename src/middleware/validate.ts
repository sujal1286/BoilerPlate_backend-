import { AnyObjectSchema } from "yup";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: AnyObjectSchema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.validate(
        {
            ...req.body,
        //   body: req.body,
        //   params: req.params,
        //   query: req.query,
        },
        { abortEarly: false } // collect all errors
      );
      next();
    } catch (err: any) {
      return res.status(400).json({
        message: "Validation error",
        errors: err.inner.map((e: any) => ({
          path: e.path,
          message: e.message,
        })),
      });
    }
  };
