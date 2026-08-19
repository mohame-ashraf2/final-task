import express from "express";
import cors from "cors";

import productRouter
  from "./routes/product.routes";
import customerRouter
  from "./routes/customer.routes";

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:4200"
}));

app.get(
  "/api/health",
  (_request, response) => {

    response.json({
      success: true,
      message: "API is running"
    });
  }
);

app.use(
  "/api/products",
  productRouter
);

app.use(
  "/api/customers",
  customerRouter
);

export default app;
