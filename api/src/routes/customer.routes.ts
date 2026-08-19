import {
  Router
} from "express";

import {
  createCustomer,
  deleteCustomer,
  getCustomerById,
  getCustomers,
  updateCustomer
} from "../controllers/customer.controller";

const router = Router();

router.post(
  "/",
  createCustomer
);

router.get(
  "/",
  getCustomers
);

router.get(
  "/:id",
  getCustomerById
);

router.patch(
  "/:id",
  updateCustomer
);

router.delete(
  "/:id",
  deleteCustomer
);

export default router;
