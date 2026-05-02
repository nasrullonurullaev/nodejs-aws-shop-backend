import * as path from "path";
import * as cdk from "aws-cdk-lib";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as nodejs from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";

export class ProductServiceStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const getProductsList = new nodejs.NodejsFunction(
      this,
      "getProductsList",
      {
        functionName: "getProductsList",
        runtime: lambda.Runtime.NODEJS_20_X,
        entry: path.join(
          __dirname,
          "..",
          "src",
          "functions",
          "getProductsList",
          "handler.ts"
        ),
        handler: "handler",
      }
    );

    const getProductsById = new nodejs.NodejsFunction(
      this,
      "getProductsById",
      {
        functionName: "getProductsById",
        runtime: lambda.Runtime.NODEJS_20_X,
        entry: path.join(
          __dirname,
          "..",
          "src",
          "functions",
          "getProductsById",
          "handler.ts"
        ),
        handler: "handler",
      }
    );

    const api = new apigateway.RestApi(this, "ProductServiceApi", {
      restApiName: "Product Service",
      deployOptions: {
        stageName: "dev",
      },
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: apigateway.Cors.DEFAULT_HEADERS,
      },
    });

    const products = api.root.addResource("products");
    products.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsList)
    );

    const productById = products.addResource("{productId}");
    productById.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsById)
    );

    new cdk.CfnOutput(this, "ProductServiceApiUrl", {
      value: api.url,
    });
    new cdk.CfnOutput(this, "ProductsEndpoint", {
      value: `${api.url}products`,
    });
  }
}
