# NodeJS AWS Shop Backend

Product Service for the nodejs-aws-shop app.

## Endpoints

- `GET /products` returns the full product list from `src/data/products.json`.
- `GET /products/{productId}` returns one product by `id`.

## Scripts

Install dependencies:

```bash
npm install
```

Bootstrap CDK once per AWS account and region:

```bash
npm run cdk:bootstrap
```

Deploy Product Service:

```bash
npm run cdk:deploy
```

The API Gateway URL is printed as `ProductServiceApiUrl` and saved to `cdk-outputs.json`.

Use that URL in the frontend as `VITE_PRODUCT_API_URL`.
