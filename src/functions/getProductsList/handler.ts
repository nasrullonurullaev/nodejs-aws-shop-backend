import { APIGatewayProxyHandler } from "aws-lambda";
import { getProducts } from "../../services/products";
import { jsonResponse } from "../../utils/response";

export const handler: APIGatewayProxyHandler = async () => {
  try {
    return jsonResponse(200, getProducts());
  } catch (error) {
    console.error("Failed to get product list", error);

    return jsonResponse(500, {
      message: "Internal server error",
    });
  }
};
