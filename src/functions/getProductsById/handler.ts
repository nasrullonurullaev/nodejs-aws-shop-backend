import { APIGatewayProxyHandler } from "aws-lambda";
import { getProductById } from "../../services/products";
import { jsonResponse } from "../../utils/response";

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const productId = event.pathParameters?.productId;

    if (!productId) {
      return jsonResponse(400, {
        message: "Product id is required",
      });
    }

    const product = getProductById(productId);

    if (!product) {
      return jsonResponse(404, {
        message: "Product not found",
      });
    }

    return jsonResponse(200, product);
  } catch (error) {
    console.error("Failed to get product by id", error);

    return jsonResponse(500, {
      message: "Internal server error",
    });
  }
};
